export type ViewerTab = 'local' | 'web';

export interface ViewerToast {
    message: string;
    type: 'success' | 'error' | 'info';
}

export interface StoredCharacter {
    id: string;
    data: any;
    addedAt: number;
    source?: 'local' | 'web';
    totalCost?: string | number;
}

export interface CharacterViewerProps {
    webCharacters?: StoredCharacter[];
}
