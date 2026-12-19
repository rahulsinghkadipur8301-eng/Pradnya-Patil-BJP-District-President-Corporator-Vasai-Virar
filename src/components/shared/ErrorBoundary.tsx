import React from "react";

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  {children: React.ReactNode; fallback?: React.ReactNode},
  ErrorBoundaryState
> {
  constructor(props: {children: React.ReactNode; fallback?: React.ReactNode}) {
    super(props);
    this.state = {hasError: false};
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return {hasError: true};
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="min-h-[40vh] flex items-center justify-center p-8 text-center text-[#10243B]">
            <div className="max-w-md rounded-xl border border-[#B89455]/35 bg-[#FAF7F0] p-6">
              <p className="font-display-en text-xl font-bold">Pradnya Patil</p>
              <p className="mt-2 text-sm text-[#4A5568]">
                A visual component could not initialize on this device. Please refresh or switch to Lite mode.
              </p>
            </div>
          </div>
        )
      );
    }
    return this.props.children;
  }
}
