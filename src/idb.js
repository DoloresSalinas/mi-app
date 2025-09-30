import { openDB } from 'idb'

export async function getDB(){
    return openDB('voice-notes-db', 1, {upgrade(db){ db.createObjectStore('notes', {keyPath:'id', autoIncrement:true})}})
}