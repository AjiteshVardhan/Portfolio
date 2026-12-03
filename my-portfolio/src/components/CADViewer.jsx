import React, { Suspense } from 'react'

const CADViewerContent = React.lazy(() => import('./CADViewerContent'))

const CELL = {
  width: '100%', height: '100%', display: 'flex',
  alignItems: 'center', justifyContent: 'center', background: '#141B24',
}
const LABEL = {
  fontFamily: 'monospace', fontSize: 11,
  color: '#B9C2CC', letterSpacing: '0.15em', textTransform: 'uppercase',
}

class ErrorBoundary extends React.Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    if (this.state.failed)
      return <div style={CELL}><span style={LABEL}>Failed to load model</span></div>
    return this.props.children
  }
}

function Fallback() {
  return <div style={CELL}><span style={LABEL}>Loading viewer…</span></div>
}

export default function CADViewer({ url, accentHex = '#3B82F6', height = '360px' }) {
  return (
    <div style={{
      width: '100%', height,
      borderRadius: '0.75rem', overflow: 'hidden',
      border: '2px solid #CFCAB9',
    }}>
      <ErrorBoundary>
        <Suspense fallback={<Fallback />}>
          <CADViewerContent url={url} accentHex={accentHex} />
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}
