import React, { createContext, useContext, useState } from 'react';

interface UIContextType {
  showBackButtons: boolean;
  setShowBackButtons: (show: boolean) => void;
}

const UIContext = createContext<UIContextType>({
  showBackButtons: false,
  setShowBackButtons: () => {},
});

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [showBackButtons, setShowBackButtons] = useState(false);
  return (
    <UIContext.Provider value={{ showBackButtons, setShowBackButtons }}>
      {children}
    </UIContext.Provider>
  );
}

export const useUI = () => useContext(UIContext);
