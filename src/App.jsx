import { useState, useEffect, useMemo } from 'react'

import './App.css'
import { getCharacters } from './characters';
import { uniqueRandomList } from './characters';
import Card from './Card';

function App() {
  const [clickedCards, setClickedCards] = useState(new Set());
  const [score, setScore] = useState(0);

  const SCORE_THRESHOLD = 10;
  // const [curr, setCurr] = useState("");

  const chars = useMemo(() => uniqueRandomList(10, 1, 50), []);
  console.log(chars);

  const [loading, setLoading] = useState(true);
  const [characters, setCharacters] = useState(new Array());
  const [allChars, setAllChars] = useState(new Array());
  const [displayedChars, setDisplayedChars] = useState(new Array());
  const [alreadyShown, setAlreadyShown] = useState(new Set());

  // All Characters (allChars)
  // State containing which characters are being used in this version of the game (chars)
  // State containing which characters are being displayed in this round of a game (toShow = subset of chars)

  // Effect to fetch all the characters with no dependencies

  // Get the list of characters to be shown


  // Function that displays the characters in toShow (it's waiting for the fetched characters, so should we use await?)
  useEffect(() => {
    async function fetchAllCharacters(){
      try {
        const fetched = await getCharacters();
        setAllChars(fetched || []);
      } catch {
        console.error("Error fetching all the characters")
      } finally {
        setLoading(false);
      }
    }
    fetchAllCharacters();
  }, [])

  

  // Effect 2, create the fixed subset after allcharacters have loaded
  useEffect(() => {
    // Get n random numbers for the round we will use
    setCharacters(uniqueRandomList(10, 0, 52));
    setAlreadyShown(new Set());

  }, [allChars])

  // Effect 3: Shuffle the subset and display 5 with at least one that has not been selected yet
  function displayCards(){
    if (characters.length == 0) return;
    // Shuffle the cards
    const shuffled = shuffleArray([...characters]);
    let toDisplay = new Array();

    setAlreadyShown((prevShown) => {
      let newShown = new Set(prevShown);

      let newCard = shuffled.find(card => !newShown.has(card));

      if (newCard){
        toDisplay.push(newCard);
        newShown.add(newCard);
      }

      for (let char of shuffled){
        if (toDisplay.length >= 5){
          break
        }


        // If the char has already been included, skip
        if (toDisplay.includes(char)){
          continue;
        }

        toDisplay.push(char);

        // If the char has not been included
        if (!newShown.has(char)){
          newShown.add(char);
        }

        
      }
      setDisplayedChars(toDisplay);
      return newShown;
    }); 
  };

  useEffect(()=> {
    displayCards();
  }, [characters])

  // Handle card click
  // Handle card click
  function handleCardClick(characterId) {
    // Use functional updates to avoid stale state
    setClickedCards(prevClicked => {
      // Check if card has already been clicked
      if (prevClicked.has(characterId)) {
        // Game over - user clicked a duplicate
        setScore(prevScore => {
          alert(`Game Over! You clicked a card twice. Final Score: ${prevScore}`);
          return 0;
        });
        // Pick new subset and reset
        setCharacters(uniqueRandomList(10, 0, 52));
        setAlreadyShown(new Set());
        return new Set();
      }

      // Mark card as clicked
      const newClicked = new Set(prevClicked).add(characterId);
      
      // Increment score and check threshold
      setScore(prevScore => {
        const newScore = prevScore + 1;
        
        // Check if score threshold is met
        if (newScore >= SCORE_THRESHOLD) {
          alert(`Congratulations! You reached the score threshold of ${SCORE_THRESHOLD}!`);
          // Pick new subset and reset
          setCharacters(uniqueRandomList(10, 0, 52));
          setAlreadyShown(new Set());
          setClickedCards(new Set());
          return 0;
        }
        
        return newScore;
      });

      // If not threshold, shuffle and display new cards
      displayCards();
      
      return newClicked;
    });
  }

  // Map displayed indices to actual character objects
  const toShow = displayedChars.map(index => allChars[index]).filter(Boolean);
  

  

  

  // When a card is clicked (event), update the score. Shuffle the cards, display the first n with event listeners
  

  return (
    <>
      <div id="score">{score}</div>
    
     {loading ? (
       <p>Loading...</p>
     ) : (
      <div className="cards-container">
      {toShow.map(character => (
        <Card 
        key={character.id}
        id={character.id}
        firstName={character.firstName}
        lastName={character.lastName}
        imageUrl={character.imageUrl}
        onClick={() => handleCardClick(character.id)}
      />

      ))}  
    </div>
     )}
    </>
  )
}

function shuffleArray(cards){
  for (let i = cards.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (cards.length)) + 0;
    [cards[i], cards[j]] = [cards[j], cards[i]];

  }
  return cards;
}

export default App


// Now let's handle the game mode, when a card is clicked, we want


// Check if the card has already been clicked
// If yes, then quit, the user has messed up, pick a new subset and reset the score to 0

// If no, then mark the card as clicked, add one to the user's score, check if the user has met the score threshold
  //  if yes then inform the user, pick a new subset and reset the score to 0
  //  if no, then  add one to the score, shuffle the cards and display