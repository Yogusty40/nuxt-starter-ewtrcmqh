
import type { DefineComponent, SlotsType } from 'vue'
type IslandComponent<T> = DefineComponent<{}, {refresh: () => Promise<void>}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, SlotsType<{ fallback: { error: unknown } }>> & T

type HydrationStrategies = {
  hydrateOnVisible?: IntersectionObserverInit | true
  hydrateOnIdle?: number | true
  hydrateOnInteraction?: keyof HTMLElementEventMap | Array<keyof HTMLElementEventMap> | true
  hydrateOnMediaQuery?: string
  hydrateAfter?: number
  hydrateWhen?: boolean
  hydrateNever?: true
}
type LazyComponent<T> = DefineComponent<HydrationStrategies, {}, {}, {}, {}, {}, {}, { hydrated: () => void }> & T


export const AtomsAppButton: typeof import("../components/atoms/AppButton.vue")['default']
export const AtomsAppColorTokens: typeof import("../components/atoms/AppColorTokens.vue")['default']
export const AtomsAppIcon: typeof import("../components/atoms/AppIcon.vue")['default']
export const AtomsAppImage: typeof import("../components/atoms/AppImage.vue")['default']
export const AtomsAppTypography: typeof import("../components/atoms/AppTypography.vue")['default']
export const MoleculesHeritageCard: typeof import("../components/molecules/HeritageCard.vue")['default']
export const MoleculesNavigationItem: typeof import("../components/molecules/NavigationItem.vue")['default']
export const MoleculesSearchForm: typeof import("../components/molecules/SearchForm.vue")['default']
export const OrganismsHeaderNavigation: typeof import("../components/organisms/HeaderNavigation.vue")['default']
export const OrganismsHeritageGrid: typeof import("../components/organisms/HeritageGrid.vue")['default']
export const NuxtWelcome: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/app/components/welcome.vue")['default']
export const NuxtLayout: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/app/components/nuxt-layout")['default']
export const NuxtErrorBoundary: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']
export const ClientOnly: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/app/components/client-only")['default']
export const DevOnly: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/app/components/dev-only")['default']
export const ServerPlaceholder: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/app/components/server-placeholder")['default']
export const NuxtLink: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/app/components/nuxt-link")['default']
export const NuxtLoadingIndicator: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']
export const NuxtTime: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']
export const NuxtRouteAnnouncer: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']
export const NuxtImg: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']
export const NuxtPicture: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']
export const NuxtPage: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/pages/runtime/page-placeholder")['default']
export const NoScript: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/head/runtime/components")['NoScript']
export const Link: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/head/runtime/components")['Link']
export const Base: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/head/runtime/components")['Base']
export const Title: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/head/runtime/components")['Title']
export const Meta: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/head/runtime/components")['Meta']
export const Style: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/head/runtime/components")['Style']
export const Head: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/head/runtime/components")['Head']
export const Html: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/head/runtime/components")['Html']
export const Body: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/head/runtime/components")['Body']
export const NuxtIsland: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/app/components/nuxt-island")['default']
export const LazyAtomsAppButton: LazyComponent<typeof import("../components/atoms/AppButton.vue")['default']>
export const LazyAtomsAppColorTokens: LazyComponent<typeof import("../components/atoms/AppColorTokens.vue")['default']>
export const LazyAtomsAppIcon: LazyComponent<typeof import("../components/atoms/AppIcon.vue")['default']>
export const LazyAtomsAppImage: LazyComponent<typeof import("../components/atoms/AppImage.vue")['default']>
export const LazyAtomsAppTypography: LazyComponent<typeof import("../components/atoms/AppTypography.vue")['default']>
export const LazyMoleculesHeritageCard: LazyComponent<typeof import("../components/molecules/HeritageCard.vue")['default']>
export const LazyMoleculesNavigationItem: LazyComponent<typeof import("../components/molecules/NavigationItem.vue")['default']>
export const LazyMoleculesSearchForm: LazyComponent<typeof import("../components/molecules/SearchForm.vue")['default']>
export const LazyOrganismsHeaderNavigation: LazyComponent<typeof import("../components/organisms/HeaderNavigation.vue")['default']>
export const LazyOrganismsHeritageGrid: LazyComponent<typeof import("../components/organisms/HeritageGrid.vue")['default']>
export const LazyNuxtWelcome: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/app/components/welcome.vue")['default']>
export const LazyNuxtLayout: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/app/components/nuxt-layout")['default']>
export const LazyNuxtErrorBoundary: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']>
export const LazyClientOnly: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/app/components/client-only")['default']>
export const LazyDevOnly: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/app/components/dev-only")['default']>
export const LazyServerPlaceholder: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/app/components/server-placeholder")['default']>
export const LazyNuxtLink: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/app/components/nuxt-link")['default']>
export const LazyNuxtLoadingIndicator: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']>
export const LazyNuxtTime: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']>
export const LazyNuxtRouteAnnouncer: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']>
export const LazyNuxtImg: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']>
export const LazyNuxtPicture: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']>
export const LazyNuxtPage: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/pages/runtime/page-placeholder")['default']>
export const LazyNoScript: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/head/runtime/components")['NoScript']>
export const LazyLink: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/head/runtime/components")['Link']>
export const LazyBase: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/head/runtime/components")['Base']>
export const LazyTitle: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/head/runtime/components")['Title']>
export const LazyMeta: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/head/runtime/components")['Meta']>
export const LazyStyle: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/head/runtime/components")['Style']>
export const LazyHead: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/head/runtime/components")['Head']>
export const LazyHtml: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/head/runtime/components")['Html']>
export const LazyBody: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/head/runtime/components")['Body']>
export const LazyNuxtIsland: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@vue+compiler-sfc@3.5.40_vite@8.0.16/node_modules/nuxt/dist/app/components/nuxt-island")['default']>

export const componentNames: string[]
