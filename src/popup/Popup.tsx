import React, {
  FC,
  useState,
  useEffect,
  useCallback,
  useLayoutEffect
} from 'react'
import classNames from 'classnames'
import QRCode from 'qrcode.react'
import CSSTransition from 'react-transition-group/CSSTransition'
import { updateConfig } from '@/_helpers/config-manager'
import { isNativeSidePanelPage } from '@/_helpers/saladict'
import { trySendMessageToTab } from '@/_helpers/message-tab'
import { useTranslate } from '@/_helpers/i18n'
import { isDarkMode } from '@/_helpers/dark-mode'
import { useSelector } from '@/content/redux'
import { DictPanelStandaloneContainer } from '@/content/components/DictPanel/DictPanelStandalone.container'

export const Popup: FC = () => {
  const { t } = useTranslate('popup')
  const isSidePanel = isNativeSidePanelPage()

  const config = useSelector(state => state.config)
  const darkMode = useSelector(state => isDarkMode(state.config.darkMode))

  /** URL box with QR code */
  const [isShowUrlBox, setIsShowUrlBox] = useState(false)
  const [currentTabUrl, setCurrentTabUrl] = useState('')

  const [dictPanelHeight, setDictPanelHeight] = useState(30)
  const expandDictPanel = useCallback(
    () => setDictPanelHeight(config.baHeight - 51),
    [config.baHeight]
  )
  const shrinkDictPanel = useCallback(
    () => setDictPanelHeight(config.baHeight - 151),
    [config.baHeight]
  )

  /** Instant Capture Mode */
  const [insCapMode, setInsCapMode] = useState<'mode' | 'pinMode'>('mode')

  const [isTempOff, setTempOff] = useState(false)

  const [isShowPageNoResponse, setShowPageNoResponse] = useState(false)

  useLayoutEffect(() => {
    if (!isSidePanel) {
      document.body.style.width =
        (config.baWidth >= 0 ? config.baWidth : config.panelWidth) + 'px'
    }
  }, [config, isSidePanel])

  useEffect(() => {
    if (!isSidePanel) {
      expandDictPanel()
    }
  }, [expandDictPanel, isSidePanel])

  useEffect(() => {
    let requestId = 0

    async function syncTabControls() {
      const request = ++requestId
      try {
        const [tab] = await browser.tabs.query({
          active: true,
          currentWindow: true
        })
        const tabId = tab && tab.id
        if (tabId == null) {
          return
        }

        const [tempOff, isPinned] = await Promise.all([
          trySendMessageToTab<'TEMP_DISABLED_STATE'>(tabId, {
            type: 'TEMP_DISABLED_STATE',
            payload: { op: 'get' }
          }),
          trySendMessageToTab<'QUERY_PIN_STATE', boolean>(tabId, {
            type: 'QUERY_PIN_STATE'
          })
        ])

        if (request === requestId) {
          setTempOff(tempOff === true)
          setInsCapMode(isPinned ? 'pinMode' : 'mode')
          setShowPageNoResponse(false)
        }
      } catch (err) {
        console.warn('Error when initializing popup tab state', err)
      }
    }

    function onTabUpdated(
      _tabId: number,
      changeInfo: { status?: string },
      tab: browser.tabs.Tab
    ) {
      if (tab.active && changeInfo.status === 'complete') {
        syncTabControls()
      }
    }

    syncTabControls()
    if (isSidePanel) {
      browser.tabs.onActivated.addListener(syncTabControls)
      browser.tabs.onUpdated.addListener(onTabUpdated)
    }

    return () => {
      requestId++
      if (isSidePanel) {
        browser.tabs.onActivated.removeListener(syncTabControls)
        browser.tabs.onUpdated.removeListener(onTabUpdated)
      }
    }
  }, [isSidePanel])

  return (
    <div
      className={classNames('popup-root', {
        'dark-mode': darkMode,
        'popup-root--side-panel': isSidePanel
      })}
      style={isSidePanel ? undefined : { height: config.baHeight }}
    >
      <DictPanelStandaloneContainer
        width="100vw"
        height={isSidePanel ? '100%' : dictPanelHeight + 'px'}
      />
      <div
        className="switch-container"
        onMouseEnter={isSidePanel ? undefined : shrinkDictPanel}
        onMouseLeave={isSidePanel ? undefined : expandDictPanel}
      >
        <div className="active-switch">
          <span className="switch-title">{t('app_temp_active_title')}</span>
          <input
            type="checkbox"
            id="opt-temp-active"
            className="btn-switch"
            checked={isTempOff}
            onChange={toggleTempOff}
            onFocus={isSidePanel ? undefined : shrinkDictPanel}
          />
          <label htmlFor="opt-temp-active"></label>
        </div>
        <div className="active-switch">
          <span className="switch-title">
            {t('instant_capture_title') +
              (insCapMode === 'pinMode' ? t('instant_capture_pinned') : '')}
          </span>
          <input
            type="checkbox"
            id="opt-instant-capture"
            className="btn-switch"
            checked={config[insCapMode].instant.enable}
            onChange={toggleInsCap}
            onFocus={isSidePanel ? undefined : shrinkDictPanel}
          />
          <label htmlFor="opt-instant-capture"></label>
        </div>
        <div className="active-switch">
          <svg
            className="icon-qrcode"
            onMouseEnter={showQRcode}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 612 612"
          >
            <path d="M0 225v25h250v-25H0zM0 25h250V0H0v25z" />
            <path d="M0 250h25V0H0v250zm225 0h25V0h-25v250zM87.5 162.5h75v-75h-75v75zM362 587v25h80v-25h-80zm0-200h80v-25h-80v25z" />
            <path d="M362 612h25V362h-25v250zm190-250v25h60v-25h-60zm-77.5 87.5v25h50v-25h-50z" />
            <path d="M432 497.958v-25h-70v25h70zM474.5 387h50v-25h-50v25zM362 225v25h250v-25H362zm0-200h250V0H362v25z" />
            <path d="M362 250h25V0h-25v250zm225 0h25V0h-25v250zm-137.5-87.5h75v-75h-75v75zM0 587v25h250v-25H0zm0-200h250v-25H0v25z" />
            <path d="M0 612h25V362H0v250zm225 0h25V362h-25v250zM87.5 524.5h75v-75h-75v75zM587 612h25V441h-25v171zM474.5 499.5v25h50v-25h-50z" />
            <path d="M474.5 449.5v75h25v-75h-25zM562 587v25h50v-25h-50z" />
          </svg>
          <span className="switch-title">{t('app_active_title')}</span>
          <input
            type="checkbox"
            id="opt-active"
            className="btn-switch"
            checked={config.active}
            onChange={toggleAppActive}
            onFocus={isSidePanel ? undefined : shrinkDictPanel}
          />
          <label htmlFor="opt-active"></label>
        </div>
        <CSSTransition
          classNames="fade"
          in={!!currentTabUrl}
          timeout={500}
          exit={false}
          mountOnEnter
          unmountOnExit
        >
          {() => (
            <div
              className="qrcode-panel"
              onMouseLeave={() => setCurrentTabUrl('')}
            >
              <QRCode
                value={currentTabUrl}
                size={250}
                bgColor={darkMode ? '#ddd' : '#fff'}
                fgColor="#222"
              />
              <p className="qrcode-panel-title">
                {isShowUrlBox ? (
                  <input
                    type="text"
                    autoFocus
                    readOnly
                    value={currentTabUrl}
                    onFocus={e => e.currentTarget.select()}
                  />
                ) : (
                  <span>{t('qrcode_title')}</span>
                )}
              </p>
              {isShowPageNoResponse && (
                <div className="page-no-response-panel">
                  <p className="page-no-response-title">
                    {t('page_no_response')}
                  </p>
                </div>
              )}
            </div>
          )}
        </CSSTransition>
      </div>
    </div>
  )

  function toggleTempOff() {
    const newTempOff = !isTempOff

    setTempOff(newTempOff)
    setShowPageNoResponse(false)

    browser.tabs
      .query({ active: true, currentWindow: true })
      .then(tabs => {
        if (tabs.length > 0 && tabs[0].id != null) {
          return trySendMessageToTab<'TEMP_DISABLED_STATE'>(tabs[0].id, {
            type: 'TEMP_DISABLED_STATE',
            payload: {
              op: 'set',
              value: newTempOff
            }
          })
        }
        return false
      })
      .then(isSuccess => {
        if (isSuccess) {
          return
        }

        setTempOff(!newTempOff)
        setShowPageNoResponse(true)
      })
      .catch(err => {
        if (process.env.DEBUG) {
          console.warn('Set tempOff failed', err)
        }

        setTempOff(!newTempOff)
        setShowPageNoResponse(true)
      })
  }

  function toggleInsCap() {
    updateConfig({
      ...config,
      [insCapMode]: {
        ...config[insCapMode],
        instant: {
          ...config[insCapMode].instant,
          enable: !config[insCapMode].instant.enable
        }
      }
    })
  }

  function toggleAppActive() {
    updateConfig({
      ...config,
      active: !config.active
    })
  }

  async function showQRcode() {
    const tabs = await browser.tabs.query({ active: true, currentWindow: true })
    if (tabs.length > 0) {
      const url = tabs[0].url
      if (url) {
        if (!url.startsWith('http')) {
          const match = /pdf\/web\/viewer\.html\?file=(.*)$/.exec(url)
          if (match) {
            setIsShowUrlBox(true)
            setCurrentTabUrl(decodeURIComponent(match[1]))
            return
          }
        }
        setIsShowUrlBox(false)
        setCurrentTabUrl(url)
      }
    }
  }
}

export default Popup
