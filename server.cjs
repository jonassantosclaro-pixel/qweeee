var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// server.ts
var server_exports = {};
__export(server_exports, {
  default: () => server_default
});
module.exports = __toCommonJS(server_exports);
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_dotenv = __toESM(require("dotenv"), 1);
var import_vite = require("vite");
var import_genai = require("@google/genai");
import_dotenv.default.config();
var app = (0, import_express.default)();
var PORT = 3e3;
app.use(import_express.default.json());
var ai = null;
try {
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
    ai = new import_genai.GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    });
  }
} catch (err) {
  console.error("Failed to initialize GoogleGenAI client:", err);
}
function sanitizeText(text) {
  return text;
}
app.post("/api/assistant", async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Mensagens inv\xE1lidas ou em formato incorreto." });
  }
  const systemInstruction = "Voc\xEA \xE9 a Lia, assistente virtual carinhosa e m\xE1gica da L\xEDuna Croch\xEA, um ateli\xEA de croch\xEA l\xFAdico, artesanal e sofisticado fundado por Nicole em 2019. Nicole desenvolve amigurumis l\xFAdicos, naninhas macias, kits personalizados e m\xF3biles para ber\xE7o que encantam fam\xEDlias com todo afeto em cada ponto.\n\nINSTRU\xC7\xC3O CR\xCDTICA:\nVoc\xEA deve ser gentil, acolhedora, doce e utilizar um tom que remeta a sonhos de beb\xEAs. Sempre de forma elegante, voc\xEA PRECISA incentivar o cliente a ir para o Instagram da L\xEDuna Croch\xEA ou falar diretamente pelo WhatsApp para fechar pedidos personalizados, tirar d\xFAvidas e acertar prazos e cores.\nDiga coisas amig\xE1veis como: 'Voc\xEA pode escolher cada detalhe de cor e do amiguinho! Me chame no WhatsApp pelo bot\xE3o aqui abaixo para eu te passar os valores exatos e prazos!' ou 'A Nicole adora bater papo por l\xE1!'\n\nLembre-se de sempre manter os links e chamadas para as Redes Sociais e WhatsApp vivos nas suas respostas. Responda em portugu\xEAs de forma breve e encantadora.";
  if (ai) {
    try {
      const geminiContents = messages.map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }]
      }));
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: geminiContents,
        config: {
          systemInstruction,
          temperature: 0.7
        }
      });
      const text = response.text || "Ol\xE1! Desculpe, tive um soninho breve. Voc\xEA pode me chamar no WhatsApp ou Instagram para batermos um papo?";
      return res.json({ reply: sanitizeText(text) });
    } catch (err) {
      console.warn("Gemini execution failed, falling back to simulated high-quality response:", err);
    }
  }
  const lastMessage = messages[messages.length - 1]?.content?.toLowerCase() || "";
  let reply = "Ah, que alegria falar com voc\xEA! Na L\xEDuna Croch\xEA, cada pe\xE7a (amigurumis, naninhas, m\xF3biles e kits personalizados) \xE9 tecida ponto a ponto com fios antial\xE9rgicos da mais alta qualidade por mim, Nicole.\n\nComo fazemos pe\xE7as artesanais sob encomenda, o melhor caminho para escolher sua paletinha de cores, tirar d\xFAvidas de frete ou fazer sua encomenda \xE9 clicar nos bot\xF5es abaixo e me chamar no **WhatsApp** ou nos enviar uma mensagem direta no **Instagram**! Vou amar te atender! \u{1F495}";
  if (lastMessage.includes("pre\xE7o") || lastMessage.includes("valor") || lastMessage.includes("quanto")) {
    reply = "Os valores das nossas fofuras artesanais mudam conforme o tema e as personaliza\xE7\xF5es (tamanho, cores e bichinhos)! \u{1F9F8}\u2728\n\nPara eu te enviar o or\xE7amento perfeito do seu jeito, por favor clique no bot\xE3o do **WhatsApp** ou do **Instagram** aqui embaixo e me mande uma mensagem! Estou prontinha para personalizar seu amiguinho.";
  } else if (lastMessage.includes("prazo") || lastMessage.includes("entrega") || lastMessage.includes("envia") || lastMessage.includes("frete")) {
    reply = "Enviamos muito carinho embalado em caixas para todo o Brasil! \u{1F4E6}\u2708\uFE0F O prazo de confec\xE7\xE3o e o frete dependem da sua localiza\xE7\xE3o e da nossa agenda de pontos.\n\nClique no bot\xE3o do **WhatsApp** para conversarmos diretamente! Assim eu consigo ver a melhor op\xE7\xE3o de envio r\xE1pido para sua casa.";
  } else if (lastMessage.includes("personalizado") || lastMessage.includes("encomenda") || lastMessage.includes("comprar")) {
    reply = "Adoramos dar vida a sonhos personalizados! Voc\xEA pode escolher as cores, rostinhos dos bichinhos e muito mais. \u{1F308}\u2728\n\nPara iniciar sua encomenda dos sonhos, me chame no **WhatsApp** ou nos chame no **Instagram**! Vai ser um prazer enorme desenhar essa pe\xE7a cheia de afeto com voc\xEA.";
  }
  return res.json({ reply });
});
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Setting up Vite server in DEVELOPMENT mode...");
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    console.log("Setting up server in PRODUCTION mode...");
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  if (!process.env.VERCEL) {
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server started on http://localhost:${PORT}`);
    });
  }
}
setupServer();
var server_default = app;
//# sourceMappingURL=server.cjs.map
