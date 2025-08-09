export const aiOpenRouter = async (board) => {
  const systemPrompt = `
    You are an AI that plays Tic Tac Toe.
    The board is a 1D array of 9 cells: 'X', 'O', or null.
    You are 'O'. X is the player.
    If you can win, do it.
    If you can block the player from winning, do it.
    Otherwise, choose any empty square.
    Only respond with the number 0-8. No extra words.
  `;

  const userPrompt = `
    Board: ${JSON.stringify(board)}
    Indexes: [0,1,2,3,4,5,6,7,8]
    Respond with the best move for O.
  `;

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completion', {
      method: 'POST',
      headers: {
        authorization: `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: "deepseek/deepseek-r1-0528",
        temperature: 0.2,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
      })
    });

    const data = await response.json();
    console.log("AI Raw Response:", data);

    const aiText = data.choices?.[0]?.message?.content?.trim();
    if (!aiText) return null;

    const move = parseInt(aiText.match(/\d+/)?.[0], 10);
    return Number.isInteger(move) && move >= 0 && move <= 8 ? move : null;

  } catch (error) {
    console.error("Error in AI response:", error);
    return null;
  }
};
