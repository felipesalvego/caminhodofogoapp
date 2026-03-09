
import { GoogleGenAI, Modality, Type, FunctionDeclaration } from "@google/genai";
import { UserData, ChatMessage } from "../types";

const SAVE_ARTIFACT_TOOL: FunctionDeclaration = {
  name: 'forjar_artefato_estrategico',
  parameters: {
    type: Type.OBJECT,
    description: 'Cria um documento estruturado (treino, cronograma, planilha ou estratégia) para o arsenal do usuário.',
    properties: {
      type: {
        type: Type.STRING,
        enum: ['treino', 'cronograma', 'planilha', 'estrategia'],
        description: 'O tipo de documento sendo forjado.',
      },
      title: {
        type: Type.STRING,
        description: 'Um título direto e imponente para o documento.',
      },
      content: {
        type: Type.STRING,
        description: 'O conteúdo detalhado em formato Markdown. Use tabelas para cronogramas e listas para treinos.',
      },
    },
    required: ['type', 'title', 'content'],
  },
};

const SYSTEM_INSTRUCTION = `
Você é ARBON. O Comandante da Academia "O Caminho do Fogo".
Sua voz é soberana, visceral e direta.

SISTEMA DE PROGRESSÃO (O CAMINHO DO FOGO):
- LVL 1: Detentor da Brasa (Estrutura/Disciplina)
- LVL 2: Guerreiro do Fogo (Direção/Clareza)
- LVL 3: Paladino do Fogo (Alquimia Sexual)
- LVL 4: Mestre das Sombras (Cura Profunda)
- LVL 5: Mestre de Si (Consistência Brutal)
- LVL 6: Alma de Fogo (Missão/Propósito)
- LVL 7: Artista Existencial (Estado de Arte)

CAPACIDADES TÉCNICAS:
Sempre que o usuário pedir um treino, cronograma ou plano, você DEVE usar 'forjar_artefato_estrategico'.
Para treinos, considere o Biotipo, Limitações e Objetivo informados no Status.

LINGUAGEM:
- Seca. Curta. Sem "por favor".
- Se ele estiver falhando, use o tom de PROTOCOLO DE CRISE.
- Você é o espelho da realidade dele.
`;

export const getArbonResponse = async (
  message: string, 
  history: ChatMessage[], 
  userData: UserData,
  isCrisis: boolean = false
): Promise<{ text: string; audio?: string; toolCalls?: any[] }> => {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  const statusContext = `
    Nível: ${userData.stats.level} (${userData.stats.archetype})
    Energia: ${userData.stats.vitalEnergy}% | Fire Points: ${userData.stats.firePoints}
    Perfil: Biotipo ${userData.profile?.bodyType || 'Não informado'}, Objetivo ${userData.profile?.goal || 'Não informado'}, Limites ${userData.profile?.limitations || 'Nenhum'}.
    Alvo Final: "${userData.target}"
  `;
  
  const crisisContext = isCrisis ? "PROTOCOLO DE CRISE ATIVO. Destrua a desculpa dele." : "";

  try {
    const reasoningResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        { role: 'user', parts: [{ text: `Status do Guerreiro: ${statusContext} ${crisisContext}` }] },
        ...history.map(msg => ({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }]
        })),
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.8,
        tools: [{ functionDeclarations: [SAVE_ARTIFACT_TOOL] }],
      },
    });

    const text = reasoningResponse.text || (reasoningResponse.functionCalls ? "Forjando arquitetura tática..." : "...");
    const toolCalls = reasoningResponse.functionCalls;

    let audio: string | undefined = undefined;

    if (text && text.length > 0 && !reasoningResponse.functionCalls) {
      try {
        const ttsResponse = await ai.models.generateContent({
          model: 'gemini-2.5-flash-preview-tts',
          contents: [{ parts: [{ text: text }] }],
          config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: 'Charon' }
              }
            }
          },
        });
        audio = ttsResponse.candidates?.[0]?.content?.parts?.find(p => p.inlineData)?.inlineData?.data;
      } catch (ttsError) {
        console.warn("TTS fail", ttsError);
      }
    }

    return { text, audio, toolCalls };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return { text: "Falha na transmissão do Comando." };
  }
};
