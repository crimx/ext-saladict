import { createConfigStream } from '@/_helpers/config-manager'
import { getNativeSidePanelApi } from '@/_helpers/native-side-panel'
import { concatMap, distinctUntilChanged, map } from 'rxjs/operators'

export function initNativeSidePanel() {
  const api = getNativeSidePanelApi()
  if (!api) {
    return
  }

  // The browser dispatches this only when no action popup is configured.
  // Call open directly to retain the toolbar click's user gesture.
  api.action.onClicked.addListener(({ windowId }) => {
    if (typeof windowId === 'number' && windowId >= 0) {
      api.sidePanel.open({ windowId }).catch(console.error)
    }
  })

  createConfigStream()
    .pipe(
      map(config => config.baOpen === 'popup_sidebar'),
      distinctUntilChanged(),
      concatMap(openSidebar =>
        api.action
          .setPopup({ popup: openSidebar ? '' : 'popup.html' })
          .catch(console.error)
      )
    )
    .subscribe()
}
