// The Big Man's Kanban Board In-Memory Datastore
class KanbanBoard {
    constructor() {
        this.columns = {
            backlog: [],
            todo: [],
            'in-progress': [],
            done: []
        };
        this.nextCardId = 1;
    }

    addCard(options) {
        const card = {
            id: this.nextCardId++,
            title: options.title,
            description: options.description || '',
            priority: options.priority || 'medium',
            tags: options.tags || [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            dueDate: options.dueDate || null
        };

        // Always add to backlog
        this.columns.backlog.push(card);
        
        return card;
    }

    updateCard(cardId, updates) {
        // Search through all columns
        for (const columnName in this.columns) {
            const column = this.columns[columnName];
            const cardIndex = column.findIndex(card => card.id === cardId);
            
            if (cardIndex !== -1) {
                const card = column[cardIndex];
                column[cardIndex] = {
                    ...card,
                    ...updates,
                    updatedAt: new Date().toISOString()
                };
                return column[cardIndex];
            }
        }

        throw new Error(`Card ${cardId} not found`);
    }

    moveCard(cardId, fromColumn, toColumn) {
        // Find the card in the source column
        const sourceColumnCards = this.columns[fromColumn];
        const cardIndex = sourceColumnCards.findIndex(card => card.id === cardId);
        
        if (cardIndex === -1) {
            throw new Error(`Card ${cardId} not found in ${fromColumn} column`);
        }

        // Remove card from source column
        const [card] = sourceColumnCards.splice(cardIndex, 1);
        
        // Add to destination column
        card.updatedAt = new Date().toISOString();
        this.columns[toColumn].push(card);

        return card;
    }

    deleteCard(cardId) {
        for (const columnName in this.columns) {
            const column = this.columns[columnName];
            const cardIndex = column.findIndex(card => card.id === cardId);
            
            if (cardIndex !== -1) {
                return column.splice(cardIndex, 1)[0];
            }
        }

        throw new Error(`Card ${cardId} not found`);
    }

    findCardById(cardId) {
        for (const columnName in this.columns) {
            const card = this.columns[columnName].find(card => card.id === cardId);
            if (card) return { column: columnName, card };
        }
        return null;
    }

    filterCards(filters) {
        let filteredCards = [];
        
        for (const columnName in this.columns) {
            const columnCards = this.columns[columnName].filter(card => {
                // Check each filter condition
                if (filters.priority && card.priority !== filters.priority) return false;
                if (filters.tags && !filters.tags.every(tag => card.tags.includes(tag))) return false;
                if (filters.dueAfter && (!card.dueDate || new Date(card.dueDate) < new Date(filters.dueAfter))) return false;
                if (filters.dueBefore && (!card.dueDate || new Date(card.dueDate) > new Date(filters.dueBefore))) return false;
                
                return true;
            });

            filteredCards = filteredCards.concat(
                columnCards.map(card => ({ ...card, column: columnName }))
            );
        }

        return filteredCards;
    }

    // Export board state for persistence or transfer
    exportState() {
        return JSON.parse(JSON.stringify(this.columns));
    }

    // Import board state (for loading or restoring)
    importState(state) {
        this.columns = JSON.parse(JSON.stringify(state));
        
        // Find the highest card ID to continue incrementing
        let maxId = 0;
        for (const column in this.columns) {
            this.columns[column].forEach(card => {
                maxId = Math.max(maxId, card.id || 0);
            });
        }
        this.nextCardId = maxId + 1;
    }
}

// Expose globally for interaction
window.theBigManKanban = new KanbanBoard();