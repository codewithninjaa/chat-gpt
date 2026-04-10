// Import the Pinecone library
const { Pinecone } =require( '@pinecone-database/pinecone');

// Initialize a Pinecone client with your API key
const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });

const cohortChatGptIndex=pc.Index("chat-gpt");

async function createMemory({vectors,metadata,messageId}){
    try {
        // Convert metadata values to strings for Pinecone compatibility
        const serializedMetadata = {};
        for (const [key, value] of Object.entries(metadata)) {
            serializedMetadata[key] = typeof value === 'object' ? JSON.stringify(value) : String(value);
        }

        await cohortChatGptIndex.upsert(
           [
            {
                id: String(messageId),
                values: vectors,
                metadata: serializedMetadata
            }
           ]
        );
        console.log("Successfully upserted to Pinecone");
    } catch(error) {
        console.error("Error upserting to Pinecone:", error);
        throw error;
    }
}

async function queryMemory({queryVector,limit=5,metadata}){
    try {
        const data= await cohortChatGptIndex.query({
            vector:queryVector,
            topK:limit,
            filter: undefined,
            includeMetadata:true
        })

        return data.matches;
    } catch(error) {
        console.error("Error querying Pinecone:", error);
        throw error;
    }
}

module.exports={
    createMemory,queryMemory
}