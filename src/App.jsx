
import React, { useState } from 'react';
import './index.css';

const questionBank = [
  {
    question: 'Name an animal that defends itself in an unusual way.',
    answers: [
      { aliases: ['bombardier beetle'], points: 100 },
      { aliases: ['texas horned lizard', 'horned lizard'], points: 90 },
      { aliases: ['hagfish', 'slime eel'], points: 85 },
      { aliases: ['pistol shrimp'], points: 80 },
      { aliases: ['opossum', 'possum'], points: 65 },
      { aliases: ['skunk'], points: 50 },
      { aliases: ['porcupine'], points: 40 },
      { aliases: ['octopus'], points: 25 },
      { aliases: ['turtle'], points: 10 }
    ]
  },
  {
    question: 'Name a natural phenomenon that sounds fictional.',
    answers: [
      { aliases: ['ball lightning'], points: 100 },
      { aliases: ['blood rain'], points: 90 },
      { aliases: ['sailing stones'], points: 85 },
      { aliases: ['fire rainbow'], points: 80 },
      { aliases: ['catatumbo lightning'], points: 75 },
      { aliases: ['frost flowers'], points: 65 },
      { aliases: ['northern lights', 'aurora borealis'], points: 35 },
      { aliases: ['tornado'], points: 10 }
    ]
  },
  {
    question: 'Name a food that might surprise someone from another country.',
    answers: [
      { aliases: ['casu marzu'], points: 100 },
      { aliases: ['balut'], points: 90 },
      { aliases: ['hakarl', 'hákarl'], points: 85 },
      { aliases: ['century egg', 'thousand year egg'], points: 75 },
      { aliases: ['surstromming', 'surströmming'], points: 70 },
      { aliases: ['escargot', 'snails'], points: 45 },
      { aliases: ['sushi'], points: 10 }
    ]
  },
  {
    question: 'Name a sea creature that looks almost unreal.',
    answers: [
      { aliases: ['goblin shark'], points: 100 },
      { aliases: ['blue dragon', 'blue sea dragon'], points: 90 },
      { aliases: ['barreleye fish', 'barreleye'], points: 85 },
      { aliases: ['blobfish'], points: 75 },
      { aliases: ['vampire squid'], points: 65 },
      { aliases: ['anglerfish'], points: 45 },
      { aliases: ['jellyfish'], points: 15 }
    ]
  },
  {
    question: 'Name an invention originally created for a different purpose.',
    answers: [
      { aliases: ['microwave oven', 'microwave'], points: 100 },
      { aliases: ['slinky'], points: 90 },
      { aliases: ['post it note', 'post-it note'], points: 80 },
      { aliases: ['play doh', 'play-doh'], points: 75 },
      { aliases: ['velcro'], points: 45 },
      { aliases: ['bubble wrap'], points: 40 }
    ]
  },
  {
    question: 'Name a real place with an unusual natural feature.',
    answers: [
      { aliases: ['salar de uyuni'], points: 100 },
      { aliases: ['door to hell', 'darvaza gas crater'], points: 90 },
      { aliases: ['giants causeway', "giant's causeway"], points: 80 },
      { aliases: ['lake natron'], points: 70 },
      { aliases: ['pamukkale'], points: 55 },
      { aliases: ['grand canyon'], points: 15 }
    ]
  },
  {
    question: 'Name an animal with a surprisingly strange ability.',
    answers: [
      { aliases: ['immortal jellyfish'], points: 100 },
      { aliases: ['axolotl'], points: 90 },
      { aliases: ['mimic octopus'], points: 85 },
      { aliases: ['electric eel'], points: 65 },
      { aliases: ['platypus'], points: 45 },
      { aliases: ['chameleon'], points: 20 }
    ]
  },
  {
    question: 'Name a real sport or competition with an unusual objective.',
    answers: [
      { aliases: ['wife carrying', 'wife carrying race'], points: 100 },
      { aliases: ['bog snorkeling'], points: 90 },
      { aliases: ['chess boxing'], points: 85 },
      { aliases: ['cheese rolling'], points: 75 },
      { aliases: ['extreme ironing'], points: 70 },
      { aliases: ['sumo wrestling'], points: 20 }
    ]
  },
  {
    question: 'Name a material with a surprising physical property.',
    answers: [
      { aliases: ['aerogel'], points: 100 },
      { aliases: ['nitinol'], points: 90 },
      { aliases: ['ferrofluid'], points: 85 },
      { aliases: ['shape memory alloy'], points: 80 },
      { aliases: ['graphene'], points: 60 },
      { aliases: ['rubber'], points: 10 }
    ]
  },
  {
    question: 'Name a sea creature with an unusual way of surviving.',
    answers: [
      { aliases: ['tardigrade', 'water bear'], points: 100 },
      { aliases: ['mantis shrimp'], points: 90 },
      { aliases: ['hagfish'], points: 85 },
      { aliases: ['pistol shrimp'], points: 80 },
      { aliases: ['sea cucumber'], points: 65 },
      { aliases: ['crab'], points: 15 }
    ]
  }
];

function normalize(value) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9 ]/g, '')
    .trim()
    .replace(/\s+/g, ' ');
}

function App() {
  const today = new Date();
  const dayNumber = Math.floor(
    Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 86400000
  );

  const dailyQuestions = Array.from({ length: 5 }, (_, i) =>
    questionBank[(dayNumber * 5 + i) % questionBank.length]
  );

  const [answers, setAnswers] = useState(['', '', '', '', '']);
  const [submitted, setSubmitted] = useState(false);

  const results = dailyQuestions.map((question, index) => {
    const typed = normalize(answers[index]);

    if (!typed) return { points: 0, matched: false };

    const match = question.answers.find(answer =>
      answer.aliases.some(alias => normalize(alias) === typed)
    );

    return {
      points: match ? match.points : 0,
      matched: Boolean(match)
    };
  });

  const totalScore = results.reduce((sum, result) => sum + result.points, 0);

  const styles = {
    page: {
      minHeight: '100vh',
      background: '#101114',
      color: '#f5f5f5',
      fontFamily: 'Arial, sans-serif',
      padding: '35px 18px',
      boxSizing: 'border-box'
    },
    container: {
      maxWidth: '650px',
      margin: '0 auto'
    },
    header: {
      textAlign: 'center',
      marginBottom: '35px'
    },
    logo: {
      fontSize: '38px',
      fontWeight: '900',
      letterSpacing: '5px',
      margin: '0'
    },
    subtitle: {
      color: '#999',
      marginTop: '8px'
    },
    card: {
      background: '#1b1d22',
      border: '1px solid #303239',
      borderRadius: '16px',
      padding: '24px',
      marginBottom: '16px'
    },
    number: {
      color: '#b5a0ff',
      fontSize: '12px',
      fontWeight: 'bold',
      letterSpacing: '2px'
    },
    question: {
      fontSize: '21px',
      lineHeight: '1.4',
      margin: '12px 0 18px'
    },
    input: {
      width: '100%',
      boxSizing: 'border-box',
      background: '#101114',
      border: '1px solid #41434b',
      borderRadius: '9px',
      color: 'white',
      padding: '15px',
      fontSize: '16px',
      outline: 'none'
    },
    button: {
      width: '100%',
      background: '#a58bff',
      color: '#17121f',
      border: 'none',
      borderRadius: '10px',
      padding: '16px',
      fontSize: '15px',
      fontWeight: 'bold',
      cursor: 'pointer',
      marginTop: '12px'
    }
  };

  return (
    <main style={styles.page}>
      <div style={styles.container}>
        <header style={styles.header}>
          <h1 style={styles.logo}>RARELY</h1>
          <p style={styles.subtitle}>Think differently. Score higher.</p>
        </header>

        <div style={{ textAlign: 'center', marginBottom: '22px' }}>
          <div style={styles.number}>TODAY'S CHALLENGE</div>
          <p style={{ color: '#aaa', fontSize: '14px' }}>
            Five questions. Type your own answers. Find the rare ones.
          </p>
        </div>

        {dailyQuestions.map((question, index) => (
          <section style={styles.card} key={index}>
            <div style={styles.number}>QUESTION {index + 1} / 5</div>
            <h2 style={styles.question}>{question.question}</h2>

            <input
              style={styles.input}
              type="text"
              placeholder="Type your answer..."
              value={answers[index]}
              disabled={submitted}
              onChange={event => {
                const updated = [...answers];
                updated[index] = event.target.value;
                setAnswers(updated);
              }}
              onKeyDown={event => {
                if (event.key === 'Enter') event.target.blur();
              }}
            />

            {submitted && (
              <div style={{
                marginTop: '14px',
                color: results[index].matched ? '#9ee6ad' : '#ffb2a8'
              }}>
                {results[index].matched
                  ? `Accepted! You earned ${results[index].points} points.`
                  : 'No match found. 0 points.'}
              </div>
            )}
          </section>
        ))}

        {!submitted ? (
          <button
            style={{
              ...styles.button,
              opacity: answers.some(answer => answer.trim()) ? 1 : 0.5
            }}
            disabled={!answers.some(answer => answer.trim())}
            onClick={() => setSubmitted(true)}
          >
            SUBMIT MY ANSWERS
          </button>
        ) : (
          <section style={{ ...styles.card, textAlign: 'center' }}>
            <div style={styles.number}>YOUR FINAL SCORE</div>
            <div style={{
              fontSize: '52px',
              fontWeight: 'bold',
              margin: '12px 0'
            }}>
              {totalScore}
            </div>
            <p style={{ color: '#aaa' }}>
              You completed today's challenge!
            </p>
          </section>
        )}

        <footer style={{
          textAlign: 'center',
          color: '#666',
          fontSize: '12px',
          marginTop: '30px'
        }}>
          A new challenge every day.
        </footer>
      </div>
    </main>
  );
}

export default App;
