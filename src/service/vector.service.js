// // Import the Pinecone library
// const { Pinecone } =require( '@pinecone-database/pinecone');

// // Initialize a Pinecone client with your API key
// const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });



// const cohortChatGptIndex=pc.Index("chat-gpt");


// async function createMemory({vectors,metadata,messageId}){
//     await cohortChatGptIndex.upsert(
//        [
//         {
//             id:messageId,
//             values:vectors,
//             metadata
//         }
//        ]
//     );
// }

// async function queryMemory({queryVector,limit=5,metadata}){
//     const data= await cohortChatGptIndex.query({
//         vector:queryVector,
//         topK:limit,
//         filter:metadata ? {metadata} : undefined,
//         includeMetadata:true
//     })

//     return data.matches
// }

// module.exports={
//     createMemory,queryMemory
// }


// Import the Pinecone library
const { Pinecone } =require( '@pinecone-database/pinecone');

// Initialize a Pinecone client with your API key
const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });

const cohortChatGptIndex=pc.Index("chat-gpt");

async function createMemory({vectors,metadata,messageId}){
    try {
        // Validate vectors
        if (!vectors || vectors.length === 0) {
            throw new Error("Vectors array is empty or undefined");
        }

        // Convert metadata values to strings for Pinecone compatibility
        const serializedMetadata = {};
        if (metadata) {
            for (const [key, value] of Object.entries(metadata)) {
                serializedMetadata[key] = typeof value === 'object' ? JSON.stringify(value) : String(value);
            }
        }

        const record = {
            id: String(messageId),
            values: vectors,
            metadata: serializedMetadata
        };

        console.log("Record being sent:", JSON.stringify(record, null, 2));
        console.log("Record array:", [record]);

        await cohortChatGptIndex.upsert([record]);
        console.log("✅ Successfully upserted to Pinecone");
    } catch(error) {
        console.error("❌ Error upserting to Pinecone:", error.message);
        console.error("Full error:", error);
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
        console.error("❌ Error querying Pinecone:", error.message);
        throw error;
    }
}

module.exports={
    createMemory,queryMemory
}