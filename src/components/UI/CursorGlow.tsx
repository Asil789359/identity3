import { useMousePosition } from '../../hooks/useEffects';

export default function CursorGlow() {
    const { x, y } = useMousePosition();

    return (
        <div
            className="cursor-glow hidden md:block"
            style={{
                left: `${x}px`,
                top: `${y}px`,
            }}
        />
    );
}
