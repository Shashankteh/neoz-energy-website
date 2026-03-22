import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children?: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ThreeErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Silently catch Three.js errors
    console.warn('3D Error caught:', error.message);
  }

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }
      return (
        <div style={{
          width: '100%', height: '500px',
          display: 'flex', alignItems: 'center',
          justifyContent: 'center'
        }}>
          <img
            src="https://images.unsplash.com/photo-1581006852262-e4307cf6283a?w=600"
            alt="NEOZ Energy Can"
            style={{
              height: '400px',
              objectFit: 'contain',
              filter: 'drop-shadow(0 0 30px rgba(0,191,255,0.6))'
            }}
          />
        </div>
      );
    }
    return this.props.children;
  }
}
