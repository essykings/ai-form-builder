export async function callOpenAI(prompt, apiKey) {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
      }),
    })
  
    if (!response.ok) {
      const errorMessage = await response.json()
      console.log(errorMessage)
      throw new Error(errorMessage.error.message)
    }
  
    const data = await response.json()
    console.log(data)
    const content = data.choices[0].message.content
  
    return content
  }
  