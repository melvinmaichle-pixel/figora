import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

/**
 * Macbook Store
 * Manages 3D model state including color, scale, and video texture
 */
const useMacbookStore = create(
    devtools(
        (set, get) => ({
            // State
            color: '#2e2c2e',
            scale: 0.08,
            texture: '/videos/feature-1.mp4',
            isLoading: false,

            // Actions
            setColor: (color) => set({ color }, false, 'setColor'),
            setScale: (scale) => set({ scale }, false, 'setScale'),
            setTexture: (texture) => set({ texture }, false, 'setTexture'),
            setLoading: (isLoading) => set({ isLoading }, false, 'setLoading'),
            
            reset: () => set({ 
                color: '#2e2c2e', 
                scale: 0.08, 
                texture: '/videos/feature-1.mp4',
                isLoading: false,
            }, false, 'reset'),

            // Computed/Selectors
            getIsLargeModel: () => get().scale >= 0.08,
        }),
        { 
            name: 'MacbookStore',
            enabled: process.env.NODE_ENV === 'development',
        }
    )
);

// Export selectors for optimized re-renders
export const selectColor = (state) => state.color;
export const selectScale = (state) => state.scale;
export const selectTexture = (state) => state.texture;
export const selectIsLoading = (state) => state.isLoading;

export default useMacbookStore;
