export async function getCharacters(){
    try {
        const response = await fetch(`https://thronesapi.com/api/v2/Characters`); 
        if(!response.ok){
            throw new Error("Could not fetch character");
        };
        // If we get to this point, let's just log success and return the json
        console.log("Success: ");
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error: ", error)
    }
}

export const uniqueRandomList = (n, min, max) => {
    const unique = new Set();

    while (unique.size < n){
        let num = Math.floor(Math.random() * (max - min + 1)) + min;
        unique.add(num);
    }

    return Array.from(unique);

}