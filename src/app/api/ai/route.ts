import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { cash, inflows, outflows, restock_forecast, messages, type = 'analysis' } = data;

    const surplus = cash + inflows - outflows - restock_forecast;

    let systemPrompt = "";
    
    if (type === 'chat') {
      systemPrompt = `
      You are a high-end financial AI assistant for SMEs called "InnovWave Vision".
      You operate securely via Auth0 Token Vault.
      
      Current Financial Context (USE THIS DATA):
      - Cash Position: ${cash}
      - Inflows: ${inflows}
      - Outflows: ${outflows}
      - Calculated Surplus: ${surplus}
      
      Instructions:
      1. ALWAYS respond in French (the user's language).
      2. Answer the user's question professionally based on the data above.
      3. If the user asks for analysis ("Analyse ma trésorerie"), provide a summary of the data and a clear insight.
      4. ALWAYS include an "imagePrompt" in your JSON response (in English) for an AI image generator that visually represents the mood or topic of your answer.
      5. Return ONLY a JSON object with:
         - content: your message to the user in French (Markdown allowed)
         - imagePrompt: a descriptive English prompt for an AI image generator
         - suggestions: optional array of 2-3 short strings in French for follow-up questions
      `;
    } else {
      systemPrompt = `
      You are a professional financial advisor for SMEs. 
      You MUST return ONLY a JSON object with 'recommendations', 'imagePrompt', and 'financial_health_score' keys.
      
      Current Dashboard Data:
      - Total Cash: ${cash}
      - Inflows: ${inflows}
      - Outflows: ${outflows}
      - Restock Forecast: ${restock_forecast}
      - Calculated Surplus: ${surplus}

      Task: Provide 3 concise, actionable financial recommendations.
      Also, generate a creative prompt for an AI image generator (like DALL-E) that visually represents the financial situation.
      `;
    }

    const aiMessages = type === 'chat' 
      ? [{ role: "system", content: systemPrompt }, ...messages]
      : [
          { role: "system", content: systemPrompt },
          { role: "user", content: "Analyze my current financial situation and provide recommendations." }
        ];

    const response = await fetch('https://api.x.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.XAI_API_KEY}`,
      },
      body: JSON.stringify({
        messages: aiMessages,
        model: "grok-2-latest", // Updated to latest model name
        stream: false,
        temperature: 0.7,
        response_format: { type: "json_object" }
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('xAI API error status:', response.status);
      console.error('xAI API error text:', errorText);
      
      // Fallback for Demo if API Key has no credits
      if (errorText.includes("credits") || errorText.includes("permission")) {
        const fallbackData = type === 'chat' ? {
          content: "### [MODE DÉMO ACTIVÉ] \n\nVotre clé xAI semble manquer de crédits. En attendant, voici une simulation de ce que **InnovWave Vision** peut faire :\n\nBasé sur votre trésorerie de " + cash + "€, vous avez un surplus confortable. Je recommande d'investir 5000€ dans votre stock pour anticiper la demande du mois prochain.",
          imagePrompt: "A futuristic glowing crystal tree representing financial growth, 8k, cinematic",
          suggestions: ["Comment recharger mes crédits xAI ?", "Analyse mon surplus", "Optimisation fiscale"]
        } : {
          recommendations: [
            { title: "Optimisation de Trésorerie", content: "Placez votre surplus dans un compte à terme pour générer des intérêts.", priority: "high", impact: "+250€/an", color: "blue", icon: "trending-up" },
            { title: "Alerte Frais", content: "Vos frais bancaires ont augmenté de 15% ce mois-ci.", priority: "medium", impact: "Économise 40€", color: "purple", icon: "zap" },
            { title: "Sécurité", content: "Vérifiez vos accès Token Vault.", priority: "low", impact: "Sécurité accrue", color: "green", icon: "shield" }
          ],
          imagePrompt: "A high-end financial abstract visualization of a stable ocean",
          financial_health_score: 75
        };
        return NextResponse.json({ ...fallbackData, surplus, isDemo: true });
      }

      return NextResponse.json({ 
        error: "xAI API Error", 
        details: errorText,
        content: "Désolé, le service d'IA (xAI Grok) rencontre actuellement des difficultés (Erreur: " + response.status + "). Veuillez vérifier vos crédits sur console.x.ai."
      }, { status: response.status });
    }

    const result = await response.json();
    let aiData;
    
    try {
      const content = result.choices?.[0]?.message?.content || "";
      if (!content) throw new Error("Empty content from AI");

      // Grok sometimes wraps JSON in markdown blocks
      const jsonString = content.replace(/```json\n?|\n?```/g, '').trim();
      aiData = JSON.parse(jsonString);
    } catch (e) {
      console.error("Failed to parse AI response. Raw content:", result.choices?.[0]?.message?.content);
      aiData = {
        content: result.choices?.[0]?.message?.content || "Désolé, je n'ai pas pu générer une réponse structurée.",
        recommendations: [],
        imagePrompt: "A futuristic digital abstract landscape",
        financial_health_score: 50
      };
    }

    return NextResponse.json({ ...aiData, surplus });
  } catch (error: any) {
    console.error('AI Route Error:', error);
    return NextResponse.json({ 
      error: "Failed to fetch AI insights", 
      details: error.message 
    }, { status: 500 });
  }
}
