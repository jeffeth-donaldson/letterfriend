export interface KeyData {
    character: char;
    sound: string;
    on_click: (character: char) => void;
    is_locked: boolean;
}