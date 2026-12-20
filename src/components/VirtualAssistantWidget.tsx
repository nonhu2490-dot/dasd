import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, MessageCircle, Send, X } from 'lucide-react';
import type { TenantConfig } from '../types/realEstate';
import { ASSISTANT_AVATAR_IMAGE } from '../data/defaults';
import { apiAssistantChat } from '../lib/storeClient';
import { buildWhatsAppLink } from '../lib/formatters';

interface VirtualAssistantWidgetProps {
  tenant: TenantConfig;
  onNavigate: (path: string) => void;
  onFallbackContact: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
}

function resolveSimpleLocalReply(
  question: string,
  tenant: TenantConfig
): string | null {
  const q = question.toLowerCase();
  if (q.includes('bairro') || q.includes('regi') || q.includes('onde')) {
    return `Atuamos em todo o Distrito Federal: ${tenant.regions.join(', ')} e regiões próximas. Fale com a Imóvel Ici pelo WhatsApp ${tenant.phone || '(61) 98448-1401'} para receber opções sob medida!`;
  }
  if (q.includes('noroeste') || q.includes('cobertura')) {
    return `No Setor Noroeste temos a Cobertura Duplex SQNW 106 (613 m², 4 suítes, 6 vagas, vista Parque Burle Marx — R$ 9.500.000), o Demartini Noroeste (Apto 609 com 2 vagas soltas) e o lançamento Moment Noroeste.`;
  }
  if (q.includes('mcmv') || q.includes('minha casa') || q.includes('samambaia') || q.includes('ceil')) {
    return `Sim! No Minha Casa Minha Vida (imóveis até R$ 600 mil) temos opções como o Edifício Viseu em Samambaia (em frente ao Metrô Furnas), Residencial Vitta em Ceilândia (QNM 29, ao lado do CAD-DF), Vento Serrano em Sobradinho e Venice Park, com condições facilitadas.`;
  }
  if (q.includes('venice') || q.includes('72')) {
    return `No Venice Park temos unidades prontas para morar com plano direto em 72x! Apto 205 D (42,05 m², 2 varandas) por R$ 591.000 e Apto 522 E (34,5 m² com marcenaria) por R$ 513.000.`;
  }
  if (q.includes('whats') || q.includes('contato') || q.includes('tel') || q.includes('ligar') || q.includes('rede')) {
    return `Nosso telefone e WhatsApp direto é ${tenant.phone || '(61) 98448-1401'}. Você também nos encontra no Instagram @imovel_ici e no YouTube @imovel_ici!`;
  }
  if (q.includes('quadra') || q.includes('credenciad')) {
    return `A Imóvel Ici (@imovel_ici) é credenciada Quadraimob, garantindo acesso direto às melhores tabelas de construtoras e lançamentos no DF.`;
  }
  return null;
}

export function VirtualAssistantWidget({
  tenant,
  onNavigate,
  onFallbackContact,
}: VirtualAssistantWidgetProps) {
  const assistantName = tenant.assistantName || 'Clara';
  const assistantRole = tenant.assistantRole || 'Consultora Virtual DF';
  const avatarUrl = tenant.assistantAvatarUrl || ASSISTANT_AVATAR_IMAGE;

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: `Olá! Eu sou a ${assistantName}, da ${tenant.companyName} (${tenant.creci}). Posso tirar dúvidas sobre imóveis no Noroeste, Guará II, Park Sul, Sobradinho, Samambaia (MCMV), Venice Park e agendar sua visita pelo WhatsApp ${tenant.phone || '(61) 98448-1401'}.`,
    },
  ]);

  const listRef = useRef<HTMLDivElement>(null);

  const whatsappUrl = buildWhatsAppLink(
    tenant.whatsapp,
    `Olá! Conversei com a ${assistantName} no site da Imóvel Ici (@imovel_ici) e quero atendimento.`
  );
  const instagramUrl = tenant.instagramUrl || 'https://www.instagram.com/imovel_ici/';

  const scrollToBottom = () => {
    window.setTimeout(() => {
      listRef.current?.scrollTo({
        top: listRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }, 60);
  };

  const handleAsk = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { id: `u_${Date.now()}`, sender: 'user', text: trimmed }]);
    setInput('');
    scrollToBottom();

    const quick = resolveSimpleLocalReply(trimmed, tenant);
    if (quick) {
      setMessages((prev) => [...prev, { id: `a_${Date.now()}`, sender: 'assistant', text: quick }]);
      scrollToBottom();
      return;
    }

    setLoading(true);
    try {
      const { reply } = await apiAssistantChat(tenant.tenantId, trimmed);
      setMessages((prev) => [...prev, { id: `a_${Date.now()}`, sender: 'assistant', text: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `a_${Date.now()}`,
          sender: 'assistant',
          text: `Fale diretamente com o corretor da Imóvel Ici pelo WhatsApp ${tenant.phone || '(61) 98448-1401'} ou Instagram @imovel_ici para receber atendimento imediato!`,
        },
      ]);
    } finally {
      setLoading(false);
      scrollToBottom();
    }
  };

  const quickTopics = [
    'Imóveis no Noroeste',
    'Venice Park (72x)',
    'Minha Casa Minha Vida',
    'WhatsApp direto',
  ];

  return (
    <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 w-[340px] max-w-[calc(100vw-2rem)] bg-white border border-[var(--border-color)] rounded-2xl shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="p-4 border-b border-[var(--border-color)] bg-[#0B4F9E] text-white flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={avatarUrl}
                  alt={assistantName}
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-full object-cover border-2 border-white/60 shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-display text-base font-bold leading-tight truncate">
                    {assistantName}
                  </p>
                  <p className="text-[11px] text-white/85 truncate">
                    {assistantRole} · Imóvel Ici
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fechar assistente"
                className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/15"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              ref={listRef}
              className="p-4 space-y-3 max-h-[250px] overflow-y-auto text-xs leading-relaxed bg-[#F8FAFC]"
            >
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-xl ${
                      m.sender === 'user'
                        ? 'bg-[#0B4F9E] text-white'
                        : 'bg-white border border-[var(--border-color)] text-[var(--ink-primary)] shadow-xs'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="text-[11px] text-[var(--ink-muted)] px-1">
                  {assistantName} está respondendo...
                </div>
              )}
            </div>

            <div className="px-4 py-2 flex flex-wrap gap-1.5 bg-white border-t border-[var(--border-color)]">
              {quickTopics.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => void handleAsk(topic)}
                  className="px-2.5 py-1 text-[11px] font-medium rounded-md border border-[var(--border-color)] bg-[#F3F6FA] text-[#0B4F9E] hover:bg-[#0B4F9E] hover:text-white transition-colors"
                >
                  {topic}
                </button>
              ))}
            </div>

            <div className="px-4 py-2.5 border-t border-[var(--border-color)] bg-[#F3F6FA] grid grid-cols-2 gap-2">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 py-2 px-2.5 text-[11px] font-semibold rounded-lg border border-[var(--border-color)] bg-white text-[var(--ink-primary)] hover:border-[#0B4F9E] transition-colors whitespace-nowrap"
              >
                <span>@imovel_ici</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2 px-2.5 text-[11px] font-semibold rounded-lg bg-[#25D366] text-white hover:opacity-95 transition-opacity whitespace-nowrap"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onFallbackContact();
                  }}
                  className="inline-flex items-center justify-center gap-1.5 py-2 px-2.5 text-[11px] font-semibold rounded-lg bg-[#E8710A] text-white whitespace-nowrap"
                >
                  <span>Atendimento</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleAsk(input);
              }}
              className="p-3 border-t border-[var(--border-color)] flex items-center gap-2 bg-white"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={`Pergunte algo para ${assistantName}...`}
                className="flex-1 h-9 px-3 text-xs bg-[#F3F6FA] border border-[var(--border-color)] rounded-lg focus:outline-none focus:border-[#0B4F9E]"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Enviar mensagem"
                className="h-9 w-9 rounded-lg bg-[#0B4F9E] text-white flex items-center justify-center disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            <div className="px-4 py-2 border-t border-[var(--border-color)] bg-[#F3F6FA] flex items-center justify-between text-[11px] text-[var(--ink-muted)]">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onNavigate('/imoveis');
                }}
                className="underline hover:text-[#0B4F9E]"
              >
                Ver todos os imóveis no DF
              </button>
              <span>Quadraimob</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.04, y: -1 }}
        whileTap={{ scale: 0.97 }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        aria-label={`Conversar com ${assistantName}, ${assistantRole}`}
        className="flex items-center gap-2.5 pr-4 pl-1.5 py-1.5 rounded-full bg-white border border-[var(--border-color)] shadow-xl hover:shadow-2xl transition-shadow cursor-pointer"
      >
        <img
          src={avatarUrl}
          alt={assistantName}
          referrerPolicy="no-referrer"
          className="w-10 h-10 rounded-full object-cover border border-[var(--border-color)] shrink-0"
        />
        <div className="text-left leading-tight hidden sm:block">
          <p className="text-xs font-bold text-[#0F1F38] whitespace-nowrap">
            {assistantName}
          </p>
          <p className="text-[11px] text-[var(--ink-muted)] whitespace-nowrap">
            {assistantRole}
          </p>
        </div>
        <MessageCircle className="w-4 h-4 text-[#0B4F9E] shrink-0 sm:ml-1" />
      </motion.button>
    </div>
  );
}
