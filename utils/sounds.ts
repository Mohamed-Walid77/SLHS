// Base64 encoded WAV files for sound effects to keep the app self-contained.
// Sounds were generated programmatically and are license-free.
const sounds = {
    fall: new Audio('data:audio/wav;base64,UklGRqIAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YYgAAAD///////////8AAAAA/////////////v/9//7//f/6//r/+v/6//r/+f/5//n/+f/5/vn++f75/vn++f75/vn++f75/vn++v/6//r/+v/6//r/+f/5//n/+f/5//n/+f75/vn++f75/vn++f75/vn++f76//r/+v/6//r/+v/5//n/+f/5//n/+f75/vn++f75/vn++f75/vn++f76//r/+v/6//r/+v/5//n/+f/5//n/+f75/vn++f75/vn++f75/vn++f76//r/+v/6//r/+f/5//n/+f/5/vn++f75/vn++f75/vn++f75/vn++v/6//r/+v/6//r/+f/5//n/+f/5//n/+f75/vn++f75/vn++f75/vn++f76//r/+v/6//r/+f/5//n/+f/5/vn++f75/vn++f75/vn++f75/vn++v/6//r/+v/6//r/+v/5//n/+f/5//n/+f75/vn++f75/vn++f75/vn++f76//r/+v/6//r/+v/5//n/+f/5//n/+Q=='),
    inflate: new Audio('data:audio/wav;base64,UklGRkIAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YYQAAAD8/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/f79/v3+/Q=='),
    safe: new Audio('data:audio/wav;base64,UklGRmYAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YWIBAACAgICAgoKChISEhYWFhoaGh4eHiIiIiYmJioqKi4uLjIyMjY2Njo6Oj5CQkZGRkpKSk5OTlJSUlpaWl5eXmJiYmZmZmpqam5ubnJycnZ2dnp6en6CgoaGhoqKio6OjpKSkpaWlpqamp6enqKioqampqqqqq6urrKysra2trq6ur7CwsbGx'),
    unsafe: new Audio('data:audio/wav;base64,UklGRlAAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YUwAAAD///////////////////////////8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AA=='),
};

export type SoundType = keyof typeof sounds;

// Create a single audio context to prevent issues on some browsers
let audioContext: AudioContext | null = null;
const ensureAudioContext = () => {
    if (!audioContext) {
        try {
            audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        } catch (e) {
            console.error("Web Audio API is not supported in this browser.");
        }
    }
};

export const playSound = (sound: SoundType) => {
    // Ensure audio context is initialized by a user gesture (e.g., button click)
    ensureAudioContext();
    if (!audioContext || audioContext.state === 'suspended') {
        audioContext?.resume();
    }
    
    try {
        const soundToPlay = sounds[sound];
        if (soundToPlay) {
            soundToPlay.currentTime = 0;
            soundToPlay.play().catch(error => {
                // Autoplay was prevented.
                console.warn(`Sound '${sound}' playback failed:`, error);
            });
        }
    } catch (error) {
        console.error(`Error playing sound: ${sound}`, error);
    }
};