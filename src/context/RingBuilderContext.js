"use client";

import { createContext, useContext, useState, useEffect } from 'react';

const RingBuilderContext = createContext();

export function RingBuilderProvider({ children }) {
    // Try to load from localStorage on mount
    const [ringState, setRingState] = useState({
        setting: null,
        diamond: null,
        currentStep: 1, // 1: Setting, 2: Diamond, 3: Complete
    });

    const setSetting = (setting) => {
        setRingState(prev => ({ ...prev, setting, currentStep: 2 }));
    };

    const setDiamond = (diamond) => {
        setRingState(prev => ({ ...prev, diamond, currentStep: 3 }));
    };

    const resetRing = () => {
        setRingState({ setting: null, diamond: null, currentStep: 1 });
    };

    return (
        <RingBuilderContext.Provider value={{ ringState, setSetting, setDiamond, resetRing }}>
            {children}
        </RingBuilderContext.Provider>
    );
}

export function useRingBuilder() {
    return useContext(RingBuilderContext);
}
