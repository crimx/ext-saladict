interface NativeSidePanelApi {
  action: {
    onClicked: {
      addListener(listener: (tab: browser.tabs.Tab) => void): void
    }
    setPopup(options: { popup: string }): Promise<void>
  }
  sidePanel: {
    open(options: { windowId: number }): Promise<void>
  }
}

declare const chrome: Partial<NativeSidePanelApi> | undefined

export function getNativeSidePanelApi(): NativeSidePanelApi | undefined {
  // The polyfill does not expose the Chromium sidePanel API.
  if (
    typeof chrome === 'undefined' ||
    !chrome?.action ||
    !chrome.sidePanel ||
    !('side_panel' in browser.runtime.getManifest())
  ) {
    return
  }

  return { action: chrome.action, sidePanel: chrome.sidePanel }
}
