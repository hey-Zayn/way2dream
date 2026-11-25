# React patterns (use these deliberately)
| Pattern | Use for | Example here |
|---|---|---|
| Custom hooks | any stateful/side-effect logic | `useBookingForm`, `useSlotAvailability`, `useDebounce` |
| Compound components | multi-part UI sharing implicit state | `Accordion` (FAQ), `Tabs`, `PricingCard.Header/Features/Cta` |
| Container / Presentational | separate data from UI | Server `PricingSection` fetches → `PricingCards` renders props |
| Composition (`children`, slots) | avoid prop drilling and boolean-prop soup | `Section`, `Card` |
| Provider + context | cross-tree state (locale, toast, wizard) | `BookingWizardProvider` |
| Reducer (`useReducer`) | multi-step or complex state | booking wizard step machine |
| Controlled inputs via RHF | forms | `FormField` wrappers |
| Variant props via `cva` | styling variants | `Button`, `Badge` |
| Polymorphic `as`/`asChild` | flexible element type | `Button asChild` + `Link` |
| Error Boundary + Suspense | resilience and streaming | `error.tsx`, `loading.tsx` |
| Discriminated unions | state/props modelling | `{status:'error', error} \| {status:'ok', data}` |

Rules:
- Logic in hooks, markup in components. A component with >3 `useState`/`useEffect` needs a hook.
- Compound components share state via context; export as `Component.Part`.
- Prefer composition over inheritance and over many boolean props.
- Props: ≤ 6. If more, group or compose.
- Avoid HOCs and render props unless a hook can't do it.
- Keys are stable ids, never array index for dynamic lists.
- Derive state; don't mirror props into state. Co-locate state with its consumer.
- `useEffect` is a last resort: not for derived data, not for event handling.
- No barrel files in `components/ui`/large folders (kills tree-shaking); feature `index.ts` exports only the public surface.