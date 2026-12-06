"use client";

import { useCallback, useEffect, useMemo, useReducer, useRef } from "react";
import { filterDestinations } from "../lib/filter-destinations";
import { paginate } from "../lib/paginate";
import { parseFilters, toSearchString } from "../lib/filter-params";
import {
  destinationRegions,
  destinationVisaTypes,
  type Destination,
  type ExplorerAction,
  type ExplorerState,
  type FacetCounts,
} from "../types";

export const PAGE_SIZE = 12;
const initialState: ExplorerState = { query: "", sort: "popular", page: 1, searchKey: 0 };

function reducer(state: ExplorerState, action: ExplorerAction): ExplorerState {
  if (action.type === "SET_QUERY") return { ...state, query: action.value, page: 1 };
  if (action.type === "SET_REGION") return { ...state, region: action.value, page: 1 };
  if (action.type === "SET_TYPE") return { ...state, visaType: action.value, page: 1 };
  if (action.type === "SET_SORT") return { ...state, sort: action.value, page: 1 };
  if (action.type === "SET_PAGE") return { ...state, page: action.value };
  if (action.type === "HYDRATE") return { ...state, ...action.value, searchKey: state.searchKey + 1 };
  if (action.value) return { ...state, [action.value]: undefined, page: 1, searchKey: action.value === "query" ? state.searchKey + 1 : state.searchKey };
  return { ...initialState, searchKey: state.searchKey + 1 };
}

export function useDestinationExplorer(destinations: Destination[]) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const hydrated = useRef(false);
  useEffect(() => {
    const parsed = parseFilters(window.location.search);
    if (window.location.search) dispatch({ type: "HYDRATE", value: parsed });
    queueMicrotask(() => { hydrated.current = true; });
  }, []);
  const items = useMemo(() => {
    const filtered = filterDestinations(destinations, { query: state.query, region: state.region, visaType: state.visaType });
    return [...filtered].sort((a, b) =>
      state.sort === "name" ? a.name.localeCompare(b.name) : Number(b.popular) - Number(a.popular) || a.name.localeCompare(b.name),
    );
  }, [destinations, state.query, state.region, state.visaType, state.sort]);
  const counts = useMemo<FacetCounts>(() => {
    const regions = Object.fromEntries(destinationRegions.map((item) => [item, 0])) as FacetCounts["regions"];
    const visaTypes = Object.fromEntries(destinationVisaTypes.map((item) => [item, 0])) as FacetCounts["visaTypes"];
    filterDestinations(destinations, { query: state.query, visaType: state.visaType }).forEach((item) => { regions[item.region] += 1; });
    filterDestinations(destinations, { query: state.query, region: state.region }).forEach((item) => item.visaTypes.forEach((type) => { visaTypes[type] += 1; }));
    return { regions, visaTypes };
  }, [destinations, state.query, state.region, state.visaType]);
  const page = useMemo(() => paginate(items, state.page, PAGE_SIZE), [items, state.page]);
  useEffect(() => { if (hydrated.current && state.page !== page.page) dispatch({ type: "SET_PAGE", value: page.page }); }, [page.page, state.page]);
  useEffect(() => { if (hydrated.current) window.history.replaceState(null, "", `${window.location.pathname}${toSearchString({ ...state, page: page.page })}`); }, [page.page, state]);
  const clear = useCallback((value?: "query" | "region" | "visaType") => dispatch({ type: "CLEAR", value }), []);
  return { state, dispatch, items: page.items, total: items.length, totalPages: page.totalPages, page: page.page, counts, clear };
}
