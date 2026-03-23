/**
 * Node 1: Memory Architecture & Hindsight Integration
 * Responsibility: Owns the Hindsight data substrate and cognitive logic.
 * Official Docs: https://hindsight.vectorize.io/ [cite: 8]
 */

const axios = require('axios');

// Official Hindsight API endpoint and Cloud UI [cite: 8, 10]
const HINDSIGHT_URL = 'https://api.hindsight.vectorize.io'; 
const API_KEY = process.env.HINDSIGHT_API_KEY || 'YOUR_API_KEY';

// Biomimetic memory hierarchy
const MemoryType = Object.freeze({
    MENTAL_MODEL: 'MENTAL_MODEL',
    OBSERVATION: 'OBSERVATION',
    WORLD_FACT: 'WORLD_FACT',
    EXPERIENCE_FACT: 'EXPERIENCE_FACT'
});

/**
 * retain(): Ingests raw interactions and converts them into time-aware, structured memory logs[cite: 349].
 * This function normalizes messy chat logs into narratives that preserve conversational context[cite: 350].
 * Ensures facts make logical sense independently of the original conversation log[cite: 350].
 */
async function retainInteraction(sessionId, data, type = MemoryType.EXPERIENCE_FACT) {
    try {
        const response = await axios.post(`${HINDSIGHT_URL}/retain`, {
            session_id: sessionId,
            interaction: data,
            timestamp: new Date().toISOString(),
            memory_type: type
        }, {
            headers: { 'Authorization': `Bearer ${API_KEY}` }
        });

        console.log('Memory Retained: [cite: 349]');
        return response.data;
    } catch (error) {
        console.error('Error in retain():', error.message);
        throw error;
    }
}

/**
 * recall(): Used to search and retrieve memories across the entire ecosystem[cite: 351].
 * Executes four strategies in parallel: semantic similarity, BM25 keyword matching, 
 * temporal filtering, and entity graph traversal[cite: 352].
 */
async function recallMemory(sessionId, query) {
    try {
        const response = await axios.post(`${HINDSIGHT_URL}/recall`, {
            session_id: sessionId,
            query: query,
            limit: 5
        }, {
            headers: { 'Authorization': `Bearer ${API_KEY}` }
        });

        return response.data.memories;
    } catch (error) {
        console.error('Error in recall():', error.message);
        throw error;
    }
}

/**
 * reflect(): Enables the agent to reason over memory to generate new observations[cite: 353, 354].
 * Sources are checked in strict priority order: Mental Models -> Observations -> Raw Facts[cite: 355].
 * This allows the agent to update beliefs and formulate nuanced answers[cite: 354].
 */
async function reflectOnData(sessionId) {
    try {
        const response = await axios.post(`${HINDSIGHT_URL}/reflect`, {
            session_id: sessionId,
            synthesis_priority: [
                MemoryType.MENTAL_MODEL,
                MemoryType.OBSERVATION
            ]
        }, {
            headers: { 'Authorization': `Bearer ${API_KEY}` }
        });

        console.log('New Observation Generated through Reflection [cite: 354]');
        return response.data;
    } catch (error) {
        console.error('Error in reflect():', error.message);
        throw error;
    }
}

/**
 * addWorldFact(): Stores indisputable data (e.g., project deadlines).
 */
async function addWorldFact(sessionId, fact) {
    return retainInteraction(sessionId, fact, MemoryType.WORLD_FACT);
}

module.exports = {
    MemoryType,
    retainInteraction,
    recallMemory,
    reflectOnData,
    addWorldFact
};
