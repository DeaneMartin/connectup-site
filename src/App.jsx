import { useState, useEffect, useRef, useCallback } from "react";

// ─── TRANSLATIONS ───────────────────────────────────────────────
const T = {
  en: {
    nav: { home: "Home", residency: "Residency & Tax", business: "Business Setup", about: "About", faq: "FAQ", contact: "Contact" },
    hero: {
      tag: "Paraguay Residency & Tax Planning",
      h1_1: "Stop Paying",
      h1_2: "Unnecessary Tax.",
      h1_3: "Discover Paraguay.",
      sub: "Thousands of international entrepreneurs, investors, and remote professionals pay far more tax than they need to because they do not know about lawful residency options. Paraguay offers one of the most accessible and legitimate pathways in the world.",
      cta1: "Book Free Consultation",
      cta2: "WhatsApp Us",
    },
    video: {
      tag: "From Our Founder",
      title: "A Conversation With Our Lawyer",
      desc: "Our founder sits down with our lawyer to walk you through the process, clarify the most common questions, and explain why getting the right guidance from the start makes all the difference.",
    },
    whois: {
      tag: "Who We Work With",
      title: "Built for Global Entrepreneurs",
      sub: "Whether you are building a business from your laptop, managing international investments, or looking for a smarter way to structure your life abroad, we help people who think beyond borders.",
      profiles: [
        { icon: "", title: "Digital Entrepreneurs", desc: "Location-independent business owners looking for a residency and tax structure that fits the way they work and live." },
        { icon: "", title: "Investors & High Net Worth Individuals", desc: "People evaluating Paraguay as a strategic part of their international portfolio with proper legal and fiscal planning." },
        { icon: "", title: "Remote Professionals", desc: "International workers who want a lawful residency foundation and clarity on where they actually stand with tax obligations." },
        { icon: "", title: "Relocation Planners", desc: "Anyone seriously considering moving to Paraguay with a clear plan, proper documentation, and professional support." },
      ],
    },
    paths: {
      tag: "Our Services",
      title: "Choose Your Path",
      cards: [
        { icon: "", title: "Residency Process Guidance", desc: "Navigate temporary and permanent residency applications with document preparation, timeline planning, and administrative support.", link: "residency" },
        { icon: "", title: "Tax Planning Consultation", desc: "Understand how Paraguayan tax residency may relate to your circumstances. Personal assessment of your income sources and obligations.", link: "tax" },
        { icon: "", title: "Relocation Setup Support", desc: "Practical arrival support including documentation guidance, local orientation, and administrative setup assistance.", link: "relocation" },
      ],
    },
    business: {
      tag: "For Companies & Entrepreneurs",
      title: "Establish Your Business in Paraguay",
      sub: "Paraguay is not only attractive for individuals. The country offers compelling structures for companies looking to operate, manufacture, or establish a legal presence in South America.",
      cards: [
        { title: "Personal Company Formation", desc: "Set up an empresa unipersonal or SRL in Paraguay. We guide you through registration, RUC, legal structure, and ongoing compliance so your business runs from day one." },
        { title: "Maquila Manufacturing", desc: "Paraguay's maquila regime allows foreign companies to manufacture locally under a favorable tax and customs framework. We help you understand eligibility, requirements, and the setup process." },
        { title: "Branch & Subsidiary Setup", desc: "Open a branch office or subsidiary of your existing international company. We coordinate with local lawyers to handle registration, capital requirements, and regulatory filings." },
        { title: "Tax Optimized Structures", desc: "Paraguay's territorial tax system can offer meaningful advantages for international businesses. We help you explore what is possible within the law and connect you with qualified tax professionals." },
      ],
    },
    process: {
      tag: "How It Works",
      title: "A Clear, Structured Process",
      steps: [
        { n: "01", title: "Discovery Call", desc: "Free 20 minute consultation to understand your situation, nationality, income sources, and objectives." },
        { n: "02", title: "Personal Assessment", desc: "We evaluate your specific circumstances against current requirements and identify your optimal pathway." },
        { n: "03", title: "Document Preparation", desc: "Guided support through documentation, apostilles, translations, and sworn declarations required for your application." },
        { n: "04", title: "Application & Filing", desc: "Professional coordination of your residency application through the appropriate migration channels." },
        { n: "05", title: "Ongoing Support", desc: "Continued guidance through renewals, permanent residency transition, and tax residency considerations." },
      ],
    },
    trust: {
      tag: "Why Work With Us",
      title: "Professional Guidance, Not Empty Promises",
      points: [
        { icon: "", title: "Legal Collaboration", desc: "We work directly alongside qualified Paraguayan lawyers and tax professionals." },
        { icon: "", title: "Transparent Process", desc: "No hidden fees and no vague timelines. You know where you stand at every stage." },
        { icon: "", title: "International Perspective", desc: "We understand cross-border complexity because we have lived it." },
        { icon: "", title: "Compliance First", desc: "Every recommendation is grounded in current Paraguayan law. We do not cut corners." },
      ],
    },
    founder: {
      tag: "Meet the Founder",
      title: "Real Guidance from Someone Who Understands",
      p1: "Having navigated the international relocation process firsthand, our founder brings both personal experience and professional expertise to every client engagement.",
      p2: "This is not about selling a dream. It is about providing clear, lawful, structured guidance to people making one of the most important decisions of their lives.",
      cta: "Learn More About Us",
    },
    cta_section: {
      title: "Ready to Explore Your Options?",
      sub: "Book a free 20 minute discovery consultation. We keep it straightforward. just an honest conversation about whether Paraguay could be right for your situation.",
      cta1: "Book Free Consultation",
      cta2: "Send WhatsApp Message",
      cta3: "Email Us",
    },
    faq: {
      tag: "Common Questions",
      title: "Frequently Asked Questions",
      items: [
        { q: "Is migration residency the same as tax residency?", a: "No. Migration residency (temporary or permanent) and tax residency are connected but distinct concepts. Migration residency is granted under Paraguay's immigration framework. Tax residency involves separate procedures through DNIT and depends on factors including your physical presence, documentation, and compliance history. We help you understand both pathways." },
        { q: "How long does the residency process typically take?", a: "Timelines vary by nationality, document readiness, and current processing conditions. Temporary residence is generally granted for up to 2 years and can be extended. Permanent residence can be requested through a change of category within specific filing windows. We provide realistic timeline guidance based on your circumstances." },
        { q: "What documents are usually required?", a: "Common requirements include a valid passport, proof of legal entry, sworn declarations, police and judicial certificates, Interpol certificate, and proof of economic solvency. Requirements vary by stage and nationality. We provide a detailed checklist tailored to your situation." },
        { q: "Do I need to visit Paraguay?", a: "Physical presence in Paraguay is typically required at certain stages of the process. We help you plan visits efficiently and understand when in-person presence is necessary." },
        { q: "What is the difference between temporary and permanent residence?", a: "Temporary residence is the initial stage, granted for up to 2 years and renewable. Permanent residence can be requested through a change of category, typically filed within 90 days before expiry of the temporary card (and up to 30 days after with penalty). Each stage has different requirements." },
        { q: "Is this legal or tax advice?", a: "No. We provide general guidance and consultancy support. We are not a law firm and do not provide formal legal or tax advice. We work alongside qualified professionals and recommend that clients obtain independent legal and tax review before making decisions." },
        { q: "Can you guarantee tax outcomes?", a: "No. Tax outcomes depend on individual circumstances including nationality, income sources, existing tax obligations, and applicable treaties. Requirements and interpretations can change. We help you understand the landscape but cannot guarantee specific results." },
        { q: "What happens in the free consultation?", a: "We spend 20 minutes understanding your situation. nationality, current residence, income sources, timeline, and objectives. We then outline whether our services may be relevant and what next steps would look like. We keep it straightforward." },
      ],
    },
    footer: {
      disclaimer: "This website provides general information only and does not constitute legal, tax, or financial advice. Requirements, timelines, and outcomes vary by individual circumstances, nationality, and applicable law. Always seek qualified professional review before making residency or tax decisions.",
      col1_title: "Services",
      col2_title: "Company",
      col3_title: "Contact",
      rights: "All rights reserved.",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
    },
    // Landing page
    landing: {
      hero_tag: "Paraguay Residency & Tax Planning",
      hero_h1_1: "Stop Overpaying.",
      hero_h1_2: "Start Planning.",
      hero_sub: "Many internationally mobile individuals are poorly structured, overpaying tax, or unclear on their lawful options. Paraguay offers a legitimate, structured pathway. with the right guidance.",
      problem_tag: "The Problem",
      problem_title: "If You are Globally Mobile, You Likely Have a Structuring Problem",
      problems: [
        "Paying tax in a country you no longer truly live in",
        "Unclear on your actual tax residency status",
        "No formal residency anywhere. creating compliance risk",
        "Receiving conflicting advice from generalist accountants",
        "Missing legitimate planning opportunities due to inaction",
      ],
      solution_tag: "The Solution",
      solution_title: "Paraguay: A Legitimate, Well-Structured Option",
      solution_points: [
        { title: "Territorial Tax System", desc: "Paraguay taxes income generated within its borders. Foreign-sourced income may be treated differently, subject to individual assessment and compliance." },
        { title: "Accessible Residency", desc: "Temporary residence can be obtained within a structured process. Requirements include standard documentation, sworn declarations, and proof of economic solvency." },
        { title: "Path to Permanence", desc: "Permanent residence can be requested through change of category from temporary residence, within defined filing windows." },
        { title: "Growing Economy", desc: "Paraguay offers a stable, growing economic environment with increasing international connectivity." },
      ],
      scope_tag: "What We Do",
      scope_title: "What Our Consultancy Covers",
      do_title: "We Help With",
      do_items: ["Residency application guidance and document preparation", "Tax residency landscape education", "Timeline and process planning", "Professional referrals to lawyers and tax advisors", "Practical relocation coordination"],
      dont_title: "We Do Not",
      dont_items: ["Provide formal legal advice", "Guarantee specific tax outcomes", "File tax returns on your behalf", "Act as your legal representative", "Promise automatic tax exemptions"],
      video_tag: "From Our Founder",
      video_title: "Hear Directly From Us",
      video_desc: "Our founder explains the process, the principles, and why honest guidance matters more than sales promises.",
    },
    // Service pages
    svc_residency: {
      tag: "Residency Process Guidance",
      title: "Navigate Paraguay's Residency System with Confidence",
      sub: "From temporary to permanent residence. structured support through every stage of the migration process.",
      sections: [
        { title: "Temporary Residence", desc: "The first stage of establishing your presence in Paraguay. Temporary residence can be granted for up to 2 years under Paraguay's migration law, and may be extended for the same period. We guide you through documentation requirements, sworn declarations, and the application process." },
        { title: "Permanent Residence", desc: "The natural progression from temporary status. Permanent residence can be requested through change of category, typically filed within 90 days before expiry of your temporary card. We help you prepare and file within the correct window." },
        { title: "Document Preparation", desc: "Requirements commonly include valid passport, proof of legal entry, police and judicial certificates, Interpol certificate, and proof of economic solvency. We provide a tailored checklist and guide you through apostilles, translations, and sworn declarations." },
        { title: "Cédula & Administrative Setup", desc: "Once residency is granted, we assist with obtaining your Paraguayan cédula (identity document) and navigating related administrative procedures." },
      ],
    },
    svc_tax: {
      tag: "Tax Planning Consultation",
      title: "Understand Your Tax Position Before You Move",
      sub: "Migration residency and tax residency are connected but not identical. We help you understand the landscape.",
      sections: [
        { title: "Tax Residency Assessment", desc: "Tax residence confirmation may involve DNIT procedures and may require cédula, RUC where relevant, tax compliance history, and movement records. We help you understand what applies to your situation." },
        { title: "Source of Income Review", desc: "Your tax obligations depend significantly on where your income is generated. We help you map your income sources and understand how they may be treated under Paraguayan territorial taxation." },
        { title: "Cross-Border Considerations", desc: "Tax residency conflicts between countries are complex. Each case depends on nationality, document history, tax profile, and current law. We help you identify the questions that need professional legal and tax review." },
        { title: "Professional Referrals", desc: "For formal tax planning and filing, we connect you with qualified Paraguayan tax professionals and international advisors who can provide binding advice." },
      ],
    },
    svc_business: {
      tag: "Business Setup in Paraguay",
      title: "Establish Your Company with the Right Foundation",
      sub: "Whether you need a personal company, a manufacturing operation under maquila, or a branch of your international business, we help you get it right from the start.",
      sections: [
        { title: "Personal Company (Empresa Unipersonal / SRL)", desc: "The most common structure for foreign entrepreneurs. We guide you through company registration, RUC enrollment, legal requirements, and ongoing compliance obligations." },
        { title: "Maquila Manufacturing Regime", desc: "Paraguay's maquila framework allows foreign companies to manufacture products locally for export under a favorable tax and customs regime. We help you understand eligibility criteria, application requirements, and the full setup process." },
        { title: "Branch & Subsidiary Registration", desc: "If you already have an international company, you can open a branch or create a Paraguayan subsidiary. We coordinate with local lawyers to handle capital requirements, registration filings, and regulatory compliance." },
        { title: "Ongoing Compliance & Support", desc: "Once your business is established, ongoing obligations include tax filings, annual renewals, and regulatory reporting. We help you stay on top of everything or connect you with professionals who will." },
      ],
    },
    svc_relocation: {
      tag: "Relocation Setup Support",
      title: "Practical Support for Your Arrival in Paraguay",
      sub: "Beyond paperwork. practical guidance for establishing yourself in Paraguay.",
      sections: [
        { title: "Arrival Coordination", desc: "Guidance on practical matters including accommodation orientation, banking considerations, and local administrative setup." },
        { title: "Administrative Setup", desc: "Support navigating local systems, obtaining necessary documentation, and understanding day-to-day requirements." },
        { title: "Local Network", desc: "Access to trusted local contacts, professional service providers, and community orientation." },
        { title: "Ongoing Support", desc: "Continued availability for questions and guidance as you settle into your new environment." },
      ],
    },
    about: {
      tag: "About Us",
      title: "Professional Guidance, Personal Understanding",
      p1: "We built this consultancy because we saw too many internationally mobile people making critical decisions based on incomplete information, unreliable advice, or overly optimistic promises.",
      p2: "Paraguay offers genuine opportunities for structured residency and tax planning. But navigating the process requires understanding specific requirements, timelines, filing windows, and compliance obligations. not generic advice from someone who is never done the paperwork.",
      p3: "Our approach is straightforward: understand your situation, assess it honestly against current requirements, and guide you through the process with proper professional support at every stage.",
      values: [
        { title: "Honesty Over Hype", desc: "We will never promise guaranteed outcomes. If Paraguay is not right for your situation, we will tell you." },
        { title: "Compliance First", desc: "Every recommendation is grounded in current law and proper procedure. We work with lawyers, not around them." },
        { title: "International Perspective", desc: "We understand cross-border complexity because we have lived it. Multiple jurisdictions, multiple tax systems, multiple languages." },
        { title: "Human Guidance", desc: "Behind every case file is a person making a significant life decision. We never forget that." },
      ],
    },
    contact: {
      tag: "Get in Touch",
      title: "Start the Conversation",
      sub: "Choose the method that works best for you. We typically respond within 24 hours on business days.",
      form_title: "Send Us a Message",
      fields: { name: "Full Name", email: "Email Address", nationality: "Nationality", residence: "Current Country of Residence", interest: "I'm interested in...", interests: ["Residency Guidance", "Tax Planning", "Relocation Support", "General Enquiry"], timeline: "Timeline", timelines: ["Within 3 months", "3-6 months", "6-12 months", "Just exploring"], message: "Your Message", submit: "Send Message" },
      whatsapp_title: "WhatsApp",
      whatsapp_desc: "Quick questions? Start a WhatsApp conversation for a fast response.",
      whatsapp_cta: "Open WhatsApp",
      email_title: "Email",
      email_desc: "Prefer email? Write to us directly.",
      booking_title: "Book a Consultation",
      booking_desc: "Schedule a free 20 minute discovery call. No obligation.",
      booking_cta: "Book Now",
    },
    lead: {
      title: "Quick Assessment",
      sub: "Tell us about your situation in 60 seconds.",
      fields: { nationality: "Your Nationality", country: "Current Country", income: "Primary Income Source", incomes: ["Employment", "Self-employed / Freelance", "Business Owner", "Investments", "Retirement", "Other"], seeking: "What are you seeking?", seekings: ["Residency Guidance", "Tax Planning", "Both", "Not Sure Yet"], timeline: "Your Timeline", timelines: ["Immediately", "Within 3 months", "3-6 months", "Just exploring"], consultation: "Consultation Preference", consultations: ["Free 20 min Discovery Call", "Paid Advisory Session"], submit: "Get My Assessment" },
    },
  },
  pt: {
    nav: { home: "Início", residency: "Residência & Impostos", services: "Serviços", about: "Sobre", faq: "FAQ", contact: "Contato" },
    hero: { tag: "Residência e Planejamento Tributário no Paraguai", h1_1: "Pare de Pagar", h1_2: "Impostos Desnecessários.", h1_3: "Descubra o Paraguai.", sub: "Milhares de empreendedores internacionais, investidores e profissionais remotos pagam muito mais impostos do que precisam porque não conhecem as opções legais de residência. O Paraguai oferece um dos caminhos mais acessíveis e legítimos do mundo.", cta1: "Agendar Consulta Gratuita", cta2: "WhatsApp" },
    whois: { tag: "Com Quem Trabalhamos", title: "Feito para Empreendedores Globais", sub: "Seja construindo um negócio do seu laptop, gerenciando investimentos internacionais ou buscando uma forma mais inteligente de estruturar sua vida no exterior, ajudamos pessoas que pensam além das fronteiras.", profiles: [{ icon: "", title: "Empreendedores Digitais", desc: "Donos de negócios independentes de localização que buscam uma estrutura de residência e tributação que se encaixe na forma como trabalham e vivem." }, { icon: "", title: "Investidores e Grandes Patrimônios", desc: "Pessoas que avaliam o Paraguai como parte estratégica de seu portfólio internacional com planejamento jurídico e fiscal adequado." }, { icon: "", title: "Profissionais Remotos", desc: "Trabalhadores internacionais que querem uma base legal de residência e clareza sobre onde realmente estão em relação às obrigações fiscais." }, { icon: "", title: "Planejadores de Realocação", desc: "Qualquer pessoa que esteja considerando seriamente mudar-se para o Paraguai com um plano claro, documentação adequada e suporte profissional." }] },
    paths: { tag: "Nossos Serviços", title: "Escolha Seu Caminho", cards: [{ icon: "", title: "Orientação de Residência", desc: "Navegue pelas aplicações de residência temporária e permanente com suporte completo.", link: "residency" }, { icon: "", title: "Consultoria Tributária", desc: "Entenda como a residência fiscal paraguaia pode se relacionar com suas circunstâncias.", link: "tax" }, { icon: "", title: "Suporte de Realocação", desc: "Suporte prático para documentação, orientação local e configuração administrativa.", link: "relocation" }] },
    business: {
      tag: "Para Empresas e Empreendedores",
      title: "Estabeleça Seu Negócio no Paraguai",
      sub: "O Paraguai não é atrativo apenas para pessoas físicas. O país oferece estruturas atraentes para empresas que desejam operar, fabricar ou estabelecer presença legal na América do Sul.",
      cards: [
        { title: "Constituição de Empresa Pessoal", desc: "Monte uma empresa unipersonal ou SRL no Paraguai. Orientamos você em todo o processo de registro, RUC, estrutura jurídica e conformidade contínua para que seu negócio funcione desde o primeiro dia." },
        { title: "Fabricação por Maquila", desc: "O regime de maquila do Paraguai permite que empresas estrangeiras fabriquem localmente sob um regime fiscal e aduaneiro favorável. Ajudamos você a entender elegibilidade, requisitos e o processo de implantação." },
        { title: "Filial e Subsidiária", desc: "Abra uma filial ou subsidiária da sua empresa internacional. Coordenamos com advogados locais para cuidar do registro, requisitos de capital e conformidade regulatória." },
        { title: "Estruturas com Otimização Fiscal", desc: "O sistema de tributação territorial do Paraguai pode oferecer vantagens significativas para negócios internacionais. Ajudamos você a explorar o que é possível dentro da lei e conectamos com profissionais tributários qualificados." },
      ],
    },
    process: { tag: "Como Funciona", title: "Um Processo Claro e Estruturado", steps: [{ n: "01", title: "Chamada Inicial", desc: "Consulta gratuita de 20 minutos para entender sua situação." }, { n: "02", title: "Avaliação Pessoal", desc: "Avaliamos suas circunstâncias contra os requisitos atuais." }, { n: "03", title: "Preparação de Documentos", desc: "Suporte guiado para documentação, apostilas e traduções." }, { n: "04", title: "Aplicação", desc: "Coordenação profissional da sua aplicação de residência." }, { n: "05", title: "Suporte Contínuo", desc: "Orientação contínua para renovações e transições." }] },
    trust: { tag: "Por Que Trabalhar Conosco", title: "Orientação Profissional, Não Promessas Vazias", points: [{ icon: "", title: "Colaboração Jurídica", desc: "Trabalhamos diretamente ao lado de advogados e profissionais tributários qualificados no Paraguai." }, { icon: "", title: "Processo Transparente", desc: "Sem taxas ocultas e sem prazos vagos. Você sabe exatamente onde está em cada etapa." }, { icon: "", title: "Perspectiva Internacional", desc: "Entendemos a complexidade transfronteiriça porque já vivemos isso." }, { icon: "", title: "Conformidade Primeiro", desc: "Cada recomendação é baseada na legislação paraguaia vigente. Não cortamos caminho." }] },
    founder: { tag: "Conheça o Fundador", title: "Orientação Real de Quem Entende", p1: "Tendo navegado o processo de realocação internacional pessoalmente, nosso fundador traz experiência pessoal e profissional.", p2: "Não se trata de vender um sonho. Trata-se de fornecer orientação clara e estruturada.", cta: "Saiba Mais" },
    cta_section: { title: "Pronto Para Explorar Suas Opções?", sub: "Agende uma consulta gratuita de 20 minutos. Sem pressão, sem obrigação.", cta1: "Agendar Consulta", cta2: "Enviar WhatsApp", cta3: "Enviar Email" },
    faq: { tag: "Perguntas Frequentes", title: "Perguntas Frequentes", items: [{ q: "Residência migratória é o mesmo que residência fiscal?", a: "Não. Residência migratória e residência fiscal são conceitos conectados mas distintos. Ajudamos você a entender ambos os caminhos." }, { q: "Quanto tempo leva o processo?", a: "Os prazos variam por nacionalidade e prontidão documental. A residência temporária é geralmente concedida por até 2 anos." }, { q: "Quais documentos são necessários?", a: "Requisitos comuns incluem passaporte válido, prova de entrada legal, declarações juramentadas, certidões policiais e judiciais, e prova de solvência econômica." }, { q: "Preciso visitar o Paraguai?", a: "A presença física é geralmente necessária em certas etapas. Ajudamos você a planejar visitas eficientemente." }, { q: "Isto é aconselhamento jurídico?", a: "Não. Fornecemos orientação geral e suporte consultivo. Recomendamos revisão profissional independente." }, { q: "Podem garantir resultados fiscais?", a: "Não. Resultados fiscais dependem de circunstâncias individuais. Ajudamos você a entender o cenário." }] },
    footer: { disclaimer: "Este site fornece apenas informações gerais e não constitui aconselhamento jurídico, fiscal ou financeiro. Requisitos e resultados variam conforme circunstâncias individuais.", col1_title: "Serviços", col2_title: "Empresa", col3_title: "Contato", rights: "Todos os direitos reservados.", privacy: "Política de Privacidade", terms: "Termos de Serviço" },
    landing: { hero_tag: "Residência e Planejamento Tributário", hero_h1_1: "Pare de Pagar Demais.", hero_h1_2: "Comece a Planejar.", hero_sub: "Muitos indivíduos internacionalmente móveis estão mal estruturados, pagando impostos além do necessário ou sem clareza sobre suas opções legais. O Paraguai oferece um caminho legítimo e estruturado — com a orientação certa.", problem_tag: "O Problema", problem_title: "Se Você É Globalmente Móvel, Provavelmente Tem um Problema de Estruturação", problems: ["Pagando impostos em um país onde não vive mais de fato", "Sem clareza sobre seu real status de residência fiscal", "Sem residência formal em lugar algum — criando risco de conformidade", "Recebendo conselhos conflitantes de contadores generalistas", "Perdendo oportunidades legítimas de planejamento por inação"], solution_tag: "A Solução", solution_title: "Paraguai: Uma Opção Legítima e Estruturada", solution_points: [{ title: "Sistema Tributário Territorial", desc: "O Paraguai tributa a renda gerada dentro de suas fronteiras. Renda de fonte estrangeira pode ser tratada de forma diferente, sujeita a avaliação individual e conformidade." }, { title: "Residência Acessível", desc: "A residência temporária pode ser obtida dentro de um processo estruturado. Os requisitos incluem documentação padrão, declarações juramentadas e comprovação de solvência econômica." }, { title: "Caminho para a Permanência", desc: "A residência permanente pode ser solicitada por mudança de categoria a partir da residência temporária, dentro de janelas de apresentação definidas." }, { title: "Economia em Crescimento", desc: "O Paraguai oferece um ambiente econômico estável e em crescimento, com conectividade internacional cada vez maior." }], scope_tag: "O Que Fazemos", scope_title: "O Que Nossa Consultoria Cobre", do_title: "Ajudamos Com", do_items: ["Orientação completa para solicitação de residência e preparação documental", "Educação sobre o cenário de residência fiscal", "Planejamento de cronogramas e processos", "Indicações de advogados e consultores tributários qualificados", "Coordenação prática de realocação"], dont_title: "Não Fazemos", dont_items: ["Aconselhamento jurídico formal", "Garantia de resultados fiscais específicos", "Declarações de impostos em seu nome", "Representação legal perante órgãos", "Promessas de isenção fiscal automática"], video_tag: "Do Nosso Fundador", video_title: "Uma Conversa Com Nosso Advogado", video_desc: "Nosso fundador conversa com nosso advogado para explicar o processo, esclarecer as dúvidas mais comuns e mostrar por que contar com a orientação certa desde o início faz toda a diferença." },
    svc_residency: { tag: "Orientação de Residência", title: "Navegue o Sistema de Residência com Confiança", sub: "De residência temporária a permanente. suporte em cada etapa.", sections: [{ title: "Residência Temporária", desc: "Concedida por até 2 anos, renovável. Orientamos toda a documentação." }, { title: "Residência Permanente", desc: "Solicitada por mudança de categoria dentro da janela correta." }, { title: "Preparação Documental", desc: "Lista personalizada com apostilas, traduções e declarações." }, { title: "Cédula e Configuração", desc: "Assistência com identidade paraguaia e procedimentos administrativos." }] },
    svc_tax: { tag: "Consultoria Tributária", title: "Entenda Sua Posição Fiscal Antes de Se Mudar", sub: "Residência migratória e fiscal são distintas. Ajudamos você a entender.", sections: [{ title: "Avaliação de Residência Fiscal", desc: "Procedimentos DNIT, cédula, RUC e registros de movimentação." }, { title: "Revisão de Fontes de Renda", desc: "Mapeamento de fontes de renda e tratamento sob tributação territorial." }, { title: "Considerações Transfronteiriças", desc: "Conflitos de residência fiscal entre países são complexos." }, { title: "Referências Profissionais", desc: "Conexão com profissionais tributários qualificados." }] },
    svc_relocation: { tag: "Suporte de Realocação", title: "Suporte Prático Para Sua Chegada", sub: "Além da papelada. orientação prática.", sections: [{ title: "Coordenação de Chegada", desc: "Orientação sobre acomodação, banco e configuração local." }, { title: "Configuração Administrativa", desc: "Navegação em sistemas locais e documentação." }, { title: "Rede Local", desc: "Contatos confiáveis e provedores de serviços." }, { title: "Suporte Contínuo", desc: "Disponibilidade contínua para perguntas." }] },
    about: { tag: "Sobre Nós", title: "Orientação Profissional, Compreensão Pessoal", p1: "Construímos esta consultoria porque vimos muitas pessoas tomando decisões críticas com informação incompleta.", p2: "O Paraguai oferece oportunidades genuínas, mas navegar o processo requer entendimento específico.", p3: "Nossa abordagem é direta: entender sua situação, avaliar honestamente e guiar com suporte profissional.", values: [{ title: "Honestidade Acima de Tudo", desc: "Nunca prometemos resultados garantidos." }, { title: "Conformidade Primeiro", desc: "Baseado na lei atual e procedimentos adequados." }, { title: "Perspectiva Internacional", desc: "Entendemos complexidade transfronteiriça." }, { title: "Orientação Humana", desc: "Por trás de cada caso há uma pessoa." }] },
    contact: { tag: "Entre em Contato", title: "Inicie a Conversa", sub: "Escolha o método que funciona melhor. Respondemos em até 24 horas.", form_title: "Envie uma Mensagem", fields: { name: "Nome Completo", email: "Email", nationality: "Nacionalidade", residence: "País de Residência Atual", interest: "Tenho interesse em...", interests: ["Orientação de Residência", "Planejamento Tributário", "Suporte de Realocação", "Consulta Geral"], timeline: "Prazo", timelines: ["Dentro de 3 meses", "3-6 meses", "6-12 meses", "Apenas explorando"], message: "Sua Mensagem", submit: "Enviar Mensagem" }, whatsapp_title: "WhatsApp", whatsapp_desc: "Perguntas rápidas? Inicie uma conversa no WhatsApp.", whatsapp_cta: "Abrir WhatsApp", email_title: "Email", email_desc: "Prefere email? Escreva diretamente.", booking_title: "Agendar Consulta", booking_desc: "Agende uma chamada gratuita de 20 minutos.", booking_cta: "Agendar Agora" },
    lead: { title: "Avaliação Rápida", sub: "Conte-nos sobre sua situação em 60 segundos.", fields: { nationality: "Sua Nacionalidade", country: "País Atual", income: "Fonte Principal de Renda", incomes: ["Emprego", "Autônomo / Freelancer", "Empresário", "Investimentos", "Aposentadoria", "Outro"], seeking: "O que você busca?", seekings: ["Orientação de Residência", "Planejamento Tributário", "Ambos", "Ainda Não Sei"], timeline: "Seu Prazo", timelines: ["Imediatamente", "Dentro de 3 meses", "3-6 meses", "Apenas explorando"], consultation: "Preferência de Consulta", consultations: ["Chamada Gratuita de 20min", "Sessão de Consultoria Paga"], submit: "Obter Avaliação" } },
  },
  es: {
    nav: { home: "Inicio", residency: "Residencia & Impuestos", services: "Servicios", about: "Nosotros", faq: "FAQ", contact: "Contacto" },
    hero: { tag: "Residencia y Planificación Fiscal en Paraguay", h1_1: "Deja de Pagar", h1_2: "Impuestos Innecesarios.", h1_3: "Descubre Paraguay.", sub: "Miles de emprendedores internacionales, inversores y profesionales remotos pagan mucho más impuestos de lo necesario porque no conocen las opciones legales de residencia. Paraguay ofrece una de las vías más accesibles y legítimas del mundo.", cta1: "Reservar Consulta Gratis", cta2: "WhatsApp" },
    whois: { tag: "Con Quién Trabajamos", title: "Hecho para Emprendedores Globales", sub: "Ya sea que estés construyendo un negocio desde tu laptop, gestionando inversiones internacionales o buscando una forma más inteligente de estructurar tu vida en el exterior, ayudamos a personas que piensan más allá de las fronteras.", profiles: [{ icon: "", title: "Emprendedores Digitales", desc: "Dueños de negocios independientes de ubicación que buscan una estructura de residencia e impuestos que se adapte a la forma en que trabajan y viven." }, { icon: "", title: "Inversores y Grandes Patrimonios", desc: "Personas que evalúan Paraguay como parte estratégica de su portafolio internacional con planificación legal y fiscal adecuada." }, { icon: "", title: "Profesionales Remotos", desc: "Trabajadores internacionales que quieren una base legal de residencia y claridad sobre dónde realmente están con sus obligaciones fiscales." }, { icon: "", title: "Planificadores de Reubicación", desc: "Cualquier persona que esté considerando seriamente mudarse a Paraguay con un plan claro, documentación adecuada y soporte profesional." }] },
    paths: { tag: "Nuestros Servicios", title: "Elige Tu Camino", cards: [{ icon: "", title: "Guía de Residencia", desc: "Navega solicitudes de residencia temporal y permanente.", link: "residency" }, { icon: "", title: "Consulta Fiscal", desc: "Comprende cómo la residencia fiscal paraguaya puede aplicar.", link: "tax" }, { icon: "", title: "Soporte de Reubicación", desc: "Apoyo práctico para tu llegada y establecimiento.", link: "relocation" }] },
    business: {
      tag: "Para Empresas y Emprendedores",
      title: "Establece Tu Negocio en Paraguay",
      sub: "Paraguay no solo es atractivo para personas físicas. El país ofrece estructuras atractivas para empresas que buscan operar, fabricar o establecer presencia legal en Sudamérica.",
      cards: [
        { title: "Constitución de Empresa Personal", desc: "Crea una empresa unipersonal o SRL en Paraguay. Te guiamos en todo el proceso de registro, RUC, estructura legal y cumplimiento continuo para que tu negocio funcione desde el primer día." },
        { title: "Fabricación por Maquila", desc: "El régimen de maquila de Paraguay permite a empresas extranjeras fabricar localmente bajo un marco fiscal y aduanero favorable. Te ayudamos a entender elegibilidad, requisitos y el proceso de implementación." },
        { title: "Filial y Subsidiaria", desc: "Abre una sucursal o subsidiaria de tu empresa internacional. Coordinamos con abogados locales para manejar el registro, requisitos de capital y cumplimiento regulatorio." },
        { title: "Estructuras con Optimización Fiscal", desc: "El sistema tributario territorial de Paraguay puede ofrecer ventajas significativas para negocios internacionales. Te ayudamos a explorar lo que es posible dentro de la ley y te conectamos con profesionales fiscales calificados." },
      ],
    },
    process: { tag: "Cómo Funciona", title: "Un Proceso Claro y Estructurado", steps: [{ n: "01", title: "Llamada Inicial", desc: "Consulta gratuita de 20 minutos." }, { n: "02", title: "Evaluación Personal", desc: "Evaluamos tus circunstancias." }, { n: "03", title: "Preparación Documental", desc: "Soporte guiado para documentación." }, { n: "04", title: "Solicitud", desc: "Coordinación profesional de tu solicitud." }, { n: "05", title: "Soporte Continuo", desc: "Orientación continua." }] },
    trust: { tag: "Por Qué Trabajar Con Nosotros", title: "Guía Profesional, No Promesas Vacías", points: [{ icon: "", title: "Colaboración Legal", desc: "Trabajamos directamente junto a abogados y profesionales fiscales calificados en Paraguay." }, { icon: "", title: "Proceso Transparente", desc: "Sin cargos ocultos y sin plazos vagos. Sabes dónde estás en cada etapa." }, { icon: "", title: "Perspectiva Internacional", desc: "Entendemos la complejidad transfronteriza porque la hemos vivido." }, { icon: "", title: "Cumplimiento Primero", desc: "Cada recomendación se basa en la legislación paraguaya vigente. No tomamos atajos." }] },
    founder: { tag: "Conoce al Fundador", title: "Orientación Real", p1: "Habiendo navegado el proceso personalmente, nuestro fundador aporta experiencia personal y profesional.", p2: "No se trata de vender un sueño sino de orientación clara y estructurada.", cta: "Conoce Más" },
    cta_section: { title: "¿Listo Para Explorar Tus Opciones?", sub: "Agenda una consulta gratuita de 20 minutos. Sin presión.", cta1: "Reservar Consulta", cta2: "Enviar WhatsApp", cta3: "Enviar Email" },
    faq: { tag: "Preguntas Frecuentes", title: "Preguntas Frecuentes", items: [{ q: "¿La residencia migratoria es lo mismo que la residencia fiscal?", a: "No. La residencia migratoria (temporal o permanente) y la residencia fiscal son conceptos conectados pero distintos. La residencia migratoria se otorga bajo el marco de inmigración de Paraguay. La residencia fiscal involucra procedimientos separados a través de la DNIT y depende de factores como tu presencia física, documentación e historial de cumplimiento. Te ayudamos a entender ambos caminos." }, { q: "¿Cuánto tiempo toma el proceso?", a: "Los plazos varían según nacionalidad, disponibilidad de documentos y condiciones de procesamiento actuales. La residencia temporal generalmente se otorga por hasta 2 años y puede extenderse. Proporcionamos orientación realista basada en tus circunstancias." }, { q: "¿Qué documentos se necesitan?", a: "Los requisitos comunes incluyen pasaporte válido, prueba de entrada legal, declaraciones juradas, certificados policiales y judiciales, certificado de Interpol y prueba de solvencia económica. Los requisitos varían según etapa y nacionalidad. Proporcionamos una lista detallada adaptada a tu situación." }, { q: "¿Es asesoramiento legal?", a: "No. Brindamos orientación general y soporte de consultoría. No somos un bufete de abogados y no proporcionamos asesoramiento legal o fiscal formal. Trabajamos junto a profesionales calificados y recomendamos que los clientes obtengan revisión legal y fiscal independiente antes de tomar decisiones." }, { q: "¿Pueden garantizar resultados fiscales?", a: "No. Los resultados fiscales dependen de circunstancias individuales incluyendo nacionalidad, fuentes de ingreso, obligaciones fiscales existentes y tratados aplicables. Los requisitos e interpretaciones pueden cambiar. Te ayudamos a entender el panorama pero no podemos garantizar resultados específicos." }] },
    footer: { disclaimer: "Este sitio proporciona información general y no constituye asesoramiento legal o fiscal.", col1_title: "Servicios", col2_title: "Empresa", col3_title: "Contacto", rights: "Todos los derechos reservados.", privacy: "Política de Privacidad", terms: "Términos de Servicio" },
    landing: { hero_tag: "Residencia y Planificación Fiscal", hero_h1_1: "Deja de Pagar de Más.", hero_h1_2: "Empieza a Planificar.", hero_sub: "Muchas personas internacionalmente móviles están mal estructuradas, pagando impuestos de más o sin claridad sobre sus opciones legales. Paraguay ofrece un camino legítimo y estructurado — con la orientación adecuada.", problem_tag: "El Problema", problem_title: "Si Eres Globalmente Móvil, Probablemente Tienes un Problema de Estructuración", problems: ["Pagando impuestos en un país donde realmente ya no vives", "Sin claridad sobre tu estatus real de residencia fiscal", "Sin residencia formal en ningún lugar — generando riesgo de incumplimiento", "Recibiendo consejos contradictorios de contadores generalistas", "Perdiendo oportunidades legítimas de planificación por inacción"], solution_tag: "La Solución", solution_title: "Paraguay: Una Opción Legítima y Estructurada", solution_points: [{ title: "Sistema Tributario Territorial", desc: "Paraguay grava la renta generada dentro de sus fronteras. La renta de fuente extranjera puede tratarse de forma diferente, sujeta a evaluación individual y cumplimiento." }, { title: "Residencia Accesible", desc: "La residencia temporal puede obtenerse dentro de un proceso estructurado. Los requisitos incluyen documentación estándar, declaraciones juradas y prueba de solvencia económica." }, { title: "Camino a la Permanencia", desc: "La residencia permanente puede solicitarse por cambio de categoría desde la residencia temporal, dentro de ventanas de presentación definidas." }, { title: "Economía en Crecimiento", desc: "Paraguay ofrece un ambiente económico estable y en crecimiento con conectividad internacional cada vez mayor." }], scope_tag: "Qué Hacemos", scope_title: "Lo Que Cubre Nuestra Consultoría", do_title: "Ayudamos Con", do_items: ["Orientación completa para solicitud de residencia y preparación documental", "Educación sobre el panorama de residencia fiscal", "Planificación de plazos y procesos", "Referencias a abogados y asesores fiscales calificados", "Coordinación práctica de reubicación"], dont_title: "No Hacemos", dont_items: ["Asesoramiento legal formal", "Garantía de resultados fiscales específicos", "Declaraciones fiscales en tu nombre", "Representación legal ante organismos", "Promesas de exención fiscal automática"], video_tag: "Del Fundador", video_title: "Una Conversación Con Nuestro Abogado", video_desc: "Nuestro fundador conversa con nuestro abogado para explicarte el proceso, aclarar las preguntas más comunes y mostrarte por qué contar con la orientación correcta desde el inicio marca toda la diferencia." },
    svc_residency: { tag: "Guía de Residencia", title: "Navega el Sistema de Residencia de Paraguay con Confianza", sub: "Desde la residencia temporal hasta la permanente — acompañamiento estructurado en cada etapa del proceso migratorio.", sections: [{ title: "Residencia Temporal", desc: "La primera etapa para establecer tu presencia en Paraguay. La residencia temporal puede otorgarse por hasta 2 años y puede extenderse. Te guiamos en los requisitos documentales, declaraciones juradas y el proceso de solicitud." }, { title: "Residencia Permanente", desc: "La progresión natural desde el estatus temporal. La residencia permanente puede solicitarse por cambio de categoría, típicamente dentro de los 90 días antes del vencimiento de tu tarjeta temporal." }, { title: "Preparación Documental", desc: "Los requisitos comúnmente incluyen pasaporte válido, prueba de entrada legal, certificados policiales y judiciales, certificado de Interpol y prueba de solvencia económica. Proporcionamos una lista personalizada con apostillas, traducciones y declaraciones juradas." }, { title: "Cédula y Configuración Administrativa", desc: "Una vez otorgada la residencia, te asistimos con la obtención de tu cédula paraguaya (documento de identidad) y la navegación de procedimientos administrativos relacionados." }] },
    svc_tax: { tag: "Consulta Fiscal", title: "Entiende Tu Posición Fiscal Antes de Mudarte", sub: "La residencia migratoria y la residencia fiscal están conectadas pero no son idénticas. Te ayudamos a entender el panorama.", sections: [{ title: "Evaluación de Residencia Fiscal", desc: "La confirmación de residencia fiscal puede involucrar procedimientos de la DNIT y puede requerir cédula, RUC donde sea relevante, historial de cumplimiento fiscal y registros de movimiento." }, { title: "Revisión de Fuentes de Ingreso", desc: "Tus obligaciones fiscales dependen significativamente de dónde se genera tu ingreso. Te ayudamos a mapear tus fuentes de ingreso y entender cómo pueden tratarse bajo la tributación territorial paraguaya." }, { title: "Consideraciones Transfronterizas", desc: "Los conflictos de residencia fiscal entre países son complejos. Cada caso depende de nacionalidad, historial documental, perfil fiscal y legislación vigente. Te ayudamos a identificar las preguntas que necesitan revisión legal y fiscal profesional." }, { title: "Referencias Profesionales", desc: "Para planificación fiscal formal y declaraciones, te conectamos con profesionales tributarios paraguayos calificados y asesores internacionales que pueden brindar asesoramiento vinculante." }] },
    svc_relocation: { tag: "Soporte de Reubicación", title: "Apoyo Práctico para Tu Llegada a Paraguay", sub: "Más allá del papeleo — orientación práctica para establecerte en Paraguay.", sections: [{ title: "Coordinación de Llegada", desc: "Orientación sobre asuntos prácticos incluyendo orientación de alojamiento, consideraciones bancarias y configuración administrativa local." }, { title: "Configuración Administrativa", desc: "Apoyo navegando sistemas locales, obteniendo documentación necesaria y entendiendo requisitos cotidianos." }, { title: "Red Local", desc: "Acceso a contactos locales de confianza, proveedores de servicios profesionales y orientación comunitaria." }, { title: "Soporte Continuo", desc: "Disponibilidad continua para preguntas y orientación mientras te estableces en tu nuevo entorno." }] },
    about: { tag: "Nosotros", title: "Orientación Profesional, Comprensión Personal", p1: "Construimos esta consultoría porque vimos a demasiadas personas internacionalmente móviles tomando decisiones críticas basadas en información incompleta, consejos poco confiables o promesas excesivamente optimistas.", p2: "Paraguay ofrece oportunidades genuinas para residencia estructurada y planificación fiscal. Pero navegar el proceso requiere entender requisitos específicos, plazos, ventanas de presentación y obligaciones de cumplimiento — no consejos genéricos de alguien que nunca ha hecho el trámite.", p3: "Nuestro enfoque es directo: entender tu situación, evaluarla honestamente contra los requisitos actuales y guiarte por el proceso con apoyo profesional adecuado en cada etapa.", values: [{ title: "Honestidad Antes que Promesas", desc: "Nunca prometemos resultados garantizados. Si Paraguay no es adecuado para tu situación, te lo diremos." }, { title: "Cumplimiento Primero", desc: "Cada recomendación se basa en la ley vigente y procedimientos adecuados. Trabajamos con abogados, no alrededor de ellos." }, { title: "Perspectiva Internacional", desc: "Entendemos la complejidad transfronteriza porque la hemos vivido. Múltiples jurisdicciones, múltiples sistemas fiscales, múltiples idiomas." }, { title: "Orientación Humana", desc: "Detrás de cada expediente hay una persona tomando una decisión de vida significativa. Nunca lo olvidamos." }] },
    contact: { tag: "Contacto", title: "Inicia la Conversación", sub: "Respondemos en 24 horas.", form_title: "Envía un Mensaje", fields: { name: "Nombre Completo", email: "Email", nationality: "Nacionalidad", residence: "País de Residencia", interest: "Me interesa...", interests: ["Guía de Residencia", "Planificación Fiscal", "Reubicación", "Consulta General"], timeline: "Plazo", timelines: ["Dentro de 3 meses", "3-6 meses", "6-12 meses", "Solo explorando"], message: "Tu Mensaje", submit: "Enviar" }, whatsapp_title: "WhatsApp", whatsapp_desc: "Preguntas rápidas por WhatsApp.", whatsapp_cta: "Abrir WhatsApp", email_title: "Email", email_desc: "Escríbenos directamente.", booking_title: "Reservar Consulta", booking_desc: "Llamada gratuita de 20 minutos.", booking_cta: "Reservar" },
    lead: { title: "Evaluación Rápida", sub: "Cuéntanos en 60 segundos.", fields: { nationality: "Tu Nacionalidad", country: "País Actual", income: "Fuente de Ingreso", incomes: ["Empleo", "Autónomo", "Empresario", "Inversiones", "Jubilación", "Otro"], seeking: "¿Qué buscas?", seekings: ["Residencia", "Planificación Fiscal", "Ambos", "No Estoy Seguro"], timeline: "Tu Plazo", timelines: ["Inmediatamente", "3 meses", "3-6 meses", "Solo explorando"], consultation: "Preferencia", consultations: ["Llamada Gratuita 20min", "Sesión Pagada"], submit: "Obtener Evaluación" } },
  },
  de: {
    nav: { home: "Start", residency: "Aufenthalt & Steuern", services: "Leistungen", about: "Über Uns", faq: "FAQ", contact: "Kontakt" },
    hero: { tag: "Aufenthalt und Steuerplanung in Paraguay", h1_1: "Hören Sie Auf", h1_2: "Unnötige Steuern zu Zahlen.", h1_3: "Entdecken Sie Paraguay.", sub: "Tausende internationale Unternehmer, Investoren und Remote-Profis zahlen weit mehr Steuern als nötig, weil sie die legalen Aufenthaltsmöglichkeiten nicht kennen. Paraguay bietet einen der zugänglichsten und legitimsten Wege weltweit.", cta1: "Kostenlose Beratung Buchen", cta2: "WhatsApp" },
    whois: { tag: "Mit Wem Wir Arbeiten", title: "Gemacht für Globale Unternehmer", sub: "Ob Sie ein Unternehmen von Ihrem Laptop aus aufbauen, internationale Investitionen verwalten oder nach einer intelligenteren Möglichkeit suchen, Ihr Leben im Ausland zu strukturieren — wir helfen Menschen, die über Grenzen hinaus denken.", profiles: [{ icon: "", title: "Digitale Unternehmer", desc: "Standortunabhängige Geschäftsinhaber, die eine Aufenthalts- und Steuerstruktur suchen, die zu ihrer Arbeits- und Lebensweise passt." }, { icon: "", title: "Investoren & Vermögende", desc: "Menschen, die Paraguay als strategischen Teil ihres internationalen Portfolios mit angemessener rechtlicher und steuerlicher Planung bewerten." }, { icon: "", title: "Remote-Profis", desc: "Internationale Fachkräfte, die eine legale Aufenthaltsgrundlage und Klarheit über ihre tatsächliche steuerliche Situation wünschen." }, { icon: "", title: "Umzugsplaner", desc: "Jeder, der ernsthaft erwägt, nach Paraguay zu ziehen — mit einem klaren Plan, ordnungsgemäßer Dokumentation und professioneller Unterstützung." }] },
    paths: { tag: "Unsere Leistungen", title: "Wählen Sie Ihren Weg", cards: [{ icon: "", title: "Aufenthaltsberatung", desc: "Temporäre und permanente Aufenthaltsanträge.", link: "residency" }, { icon: "", title: "Steuerberatung", desc: "Steuerliche Auswirkungen verstehen.", link: "tax" }, { icon: "", title: "Umzugsunterstützung", desc: "Praktische Unterstützung vor Ort.", link: "relocation" }] },
    process: { tag: "So Funktioniert Es", title: "Ein Klarer Prozess", steps: [{ n: "01", title: "Erstgespräch", desc: "Kostenloses 20 Minuten-Gespräch." }, { n: "02", title: "Bewertung", desc: "Analyse Ihrer Umstände." }, { n: "03", title: "Dokumentenvorbereitung", desc: "Unterstützung bei Unterlagen." }, { n: "04", title: "Antragstellung", desc: "Professionelle Koordination." }, { n: "05", title: "Laufende Betreuung", desc: "Kontinuierliche Unterstützung." }] },
    trust: { tag: "Warum Mit Uns Arbeiten", title: "Professionelle Beratung, Keine Leeren Versprechen", points: [{ icon: "", title: "Juristische Zusammenarbeit", desc: "Wir arbeiten direkt mit qualifizierten paraguayischen Anwälten und Steuerexperten zusammen." }, { icon: "", title: "Transparenter Prozess", desc: "Keine versteckten Gebühren und keine vagen Zeitpläne. Sie wissen in jeder Phase, wo Sie stehen." }, { icon: "", title: "Internationale Perspektive", desc: "Wir verstehen grenzüberschreitende Komplexität, weil wir sie selbst erlebt haben." }, { icon: "", title: "Compliance Zuerst", desc: "Jede Empfehlung basiert auf dem aktuellen paraguayischen Recht. Wir nehmen keine Abkürzungen." }] },
    founder: { tag: "Der Gründer", title: "Echte Beratung", p1: "Unser Gründer bringt persönliche und professionelle Erfahrung.", p2: "Klare, strukturierte Anleitung statt Verkaufsversprechen.", cta: "Mehr Erfahren" },
    cta_section: { title: "Bereit Ihre Optionen zu Erkunden?", sub: "Buchen Sie ein kostenloses 20 Minuten-Gespräch.", cta1: "Beratung Buchen", cta2: "WhatsApp Senden", cta3: "E-Mail Senden" },
    faq: { tag: "Häufige Fragen", title: "Häufig Gestellte Fragen", items: [{ q: "Ist Aufenthaltserlaubnis gleich Steueransässigkeit?", a: "Nein. Verbunden aber unterschiedlich." }, { q: "Wie lange dauert der Prozess?", a: "Temporärer Aufenthalt bis zu 2 Jahre." }, { q: "Welche Dokumente werden benötigt?", a: "Reisepass, Einreisenachweis, eidesstattliche Erklärungen, Polizeizeugnisse." }, { q: "Ist dies Rechtsberatung?", a: "Nein. Allgemeine Orientierung." }, { q: "Können Sie Steuerergebnisse garantieren?", a: "Nein. Individuelle Umstände bestimmen Ergebnisse." }] },
    footer: { disclaimer: "Diese Website bietet allgemeine Informationen und stellt keine Rechts- oder Steuerberatung dar.", col1_title: "Leistungen", col2_title: "Unternehmen", col3_title: "Kontakt", rights: "Alle Rechte vorbehalten.", privacy: "Datenschutz", terms: "AGB" },
    landing: { hero_tag: "Aufenthalt & Steuerplanung", hero_h1_1: "Hören Sie Auf zu Überzahlen.", hero_h1_2: "Beginnen Sie zu Planen.", hero_sub: "Paraguay bietet einen legitimen, strukturierten Weg.", problem_tag: "Das Problem", problem_title: "Global Mobil? Wahrscheinlich ein Strukturproblem", problems: ["Steuern zahlen wo Sie nicht mehr leben", "Unklarer Steuerstatus", "Keine formale Residenz", "Widersprüchliche Beratung", "Verpasste Möglichkeiten"], solution_tag: "Die Lösung", solution_title: "Paraguay: Eine Legitime Option", solution_points: [{ title: "Territorialsystem", desc: "Besteuerung inländischer Einkünfte." }, { title: "Zugängliche Residenz", desc: "Strukturierter Prozess." }, { title: "Weg zur Permanenz", desc: "Kategoriewechsel möglich." }, { title: "Wachsende Wirtschaft", desc: "Stabiles Umfeld." }], scope_tag: "Was Wir Tun", scope_title: "Unser Beratungsumfang", do_title: "Wir Helfen Bei", do_items: ["Antragsberatung", "Steuerliche Bildung", "Zeitplanung", "Professionelle Empfehlungen", "Umzugskoordination"], dont_title: "Wir Bieten Nicht", dont_items: ["Formale Rechtsberatung", "Garantierte Ergebnisse", "Steuererklärungen", "Rechtsvertretung", "Automatische Befreiungen"], video_tag: "Vom Gründer", video_title: "Direkt Hören", video_desc: "Unser Gründer erklärt den Prozess." },
    svc_residency: { tag: "Aufenthaltsberatung", title: "Navigieren Sie das System", sub: "Von temporär zu permanent.", sections: [{ title: "Temporärer Aufenthalt", desc: "Bis zu 2 Jahre, verlängerbar." }, { title: "Permanenter Aufenthalt", desc: "Durch Kategoriewechsel." }, { title: "Dokumentation", desc: "Individuelle Checkliste." }, { title: "Cédula", desc: "Administrative Unterstützung." }] },
    svc_tax: { tag: "Steuerberatung", title: "Verstehen Sie Ihre Steuerposition", sub: "Migration und Steuern sind unterschiedlich.", sections: [{ title: "Steuerbewertung", desc: "DNIT-Verfahren." }, { title: "Einkommensquellen", desc: "Einkommensmapping." }, { title: "Grenzüberschreitend", desc: "Konflikte verstehen." }, { title: "Empfehlungen", desc: "Qualifizierte Fachleute." }] },
    svc_relocation: { tag: "Umzugsunterstützung", title: "Praktische Unterstützung", sub: "Über Papierkram hinaus.", sections: [{ title: "Ankunft", desc: "Praktische Orientierung." }, { title: "Verwaltung", desc: "Lokale Systeme." }, { title: "Netzwerk", desc: "Vertrauenswürdige Kontakte." }, { title: "Betreuung", desc: "Laufende Verfügbarkeit." }] },
    about: { tag: "Über Uns", title: "Professionelle Beratung", p1: "Gegründet wegen unzuverlässiger Information.", p2: "Paraguay bietet echte Möglichkeiten.", p3: "Direkt: verstehen, bewerten, begleiten.", values: [{ title: "Ehrlichkeit", desc: "Keine garantierten Ergebnisse." }, { title: "Compliance", desc: "Geltendes Recht." }, { title: "Global", desc: "Grenzüberschreitend." }, { title: "Menschlich", desc: "Jeder Fall ist eine Person." }] },
    contact: { tag: "Kontakt", title: "Starten Sie das Gespräch", sub: "Antwort innerhalb von 24 Stunden.", form_title: "Nachricht Senden", fields: { name: "Vollständiger Name", email: "E-Mail", nationality: "Nationalität", residence: "Aktuelles Wohnsitzland", interest: "Ich interessiere mich für...", interests: ["Aufenthaltsberatung", "Steuerplanung", "Umzugsunterstützung", "Allgemeine Anfrage"], timeline: "Zeitrahmen", timelines: ["Innerhalb von 3 Monaten", "3-6 Monate", "6-12 Monate", "Nur erkunden"], message: "Ihre Nachricht", submit: "Senden" }, whatsapp_title: "WhatsApp", whatsapp_desc: "Schnelle Fragen per WhatsApp.", whatsapp_cta: "WhatsApp Öffnen", email_title: "E-Mail", email_desc: "Schreiben Sie uns direkt.", booking_title: "Beratung Buchen", booking_desc: "Kostenloses 20 Minuten-Gespräch.", booking_cta: "Jetzt Buchen" },
    lead: { title: "Schnellbewertung", sub: "Erzählen Sie uns in 60 Sekunden.", fields: { nationality: "Nationalität", country: "Aktuelles Land", income: "Einkommensquelle", incomes: ["Anstellung", "Selbstständig", "Unternehmer", "Investitionen", "Rente", "Andere"], seeking: "Was suchen Sie?", seekings: ["Aufenthalt", "Steuerplanung", "Beides", "Noch Unsicher"], timeline: "Zeitrahmen", timelines: ["Sofort", "3 Monate", "3-6 Monate", "Nur erkunden"], consultation: "Präferenz", consultations: ["Kostenloses 20min Gespräch", "Bezahlte Sitzung"], submit: "Bewertung Erhalten" } },
  },
  nl: {
    nav: { home: "Home", residency: "Verblijf & Belasting", services: "Diensten", about: "Over Ons", faq: "FAQ", contact: "Contact" },
    hero: { tag: "Verblijf en Belastingplanning in Paraguay", h1_1: "Stop met", h1_2: "Onnodige Belasting Betalen.", h1_3: "Ontdek Paraguay.", sub: "Duizenden internationale ondernemers, investeerders en remote professionals betalen veel meer belasting dan nodig omdat ze de legale verblijfsopties niet kennen. Paraguay biedt een van de meest toegankelijke en legitieme routes ter wereld.", cta1: "Gratis Consultatie Boeken", cta2: "WhatsApp" },
    whois: { tag: "Met Wie Wij Werken", title: "Gemaakt voor Globale Ondernemers", sub: "Of u nu een bedrijf opbouwt vanaf uw laptop, internationale investeringen beheert of op zoek bent naar een slimmere manier om uw leven in het buitenland te structureren, wij helpen mensen die verder denken dan grenzen.", profiles: [{ icon: "", title: "Digitale Ondernemers", desc: "Locatieonafhankelijke bedrijfseigenaren die op zoek zijn naar een verblijfs- en belastingstructuur die past bij de manier waarop ze werken en leven." }, { icon: "", title: "Investeerders & Vermogende Particulieren", desc: "Mensen die Paraguay evalueren als strategisch onderdeel van hun internationale portfolio met gedegen juridische en fiscale planning." }, { icon: "", title: "Remote Professionals", desc: "Internationale werknemers die een legale verblijfsgrondslag willen en duidelijkheid over waar ze daadwerkelijk staan met belastingverplichtingen." }, { icon: "", title: "Verhuisplanners", desc: "Iedereen die serieus overweegt naar Paraguay te verhuizen met een duidelijk plan, juiste documentatie en professionele ondersteuning." }] },
    paths: { tag: "Onze Diensten", title: "Kies Uw Pad", cards: [{ icon: "", title: "Verblijfsbegeleiding", desc: "Tijdelijke en permanente verblijfsaanvragen.", link: "residency" }, { icon: "", title: "Belastingconsultatie", desc: "Begrijp fiscale implicaties.", link: "tax" }, { icon: "", title: "Verhuisondersteuning", desc: "Praktische hulp ter plaatse.", link: "relocation" }] },
    process: { tag: "Hoe Het Werkt", title: "Een Helder Proces", steps: [{ n: "01", title: "Kennismaking", desc: "Gratis 20 minuten gesprek." }, { n: "02", title: "Beoordeling", desc: "Analyse van uw situatie." }, { n: "03", title: "Documentvoorbereiding", desc: "Begeleiding bij documenten." }, { n: "04", title: "Aanvraag", desc: "Professionele coördinatie." }, { n: "05", title: "Doorlopende Begeleiding", desc: "Continue ondersteuning." }] },
    trust: { tag: "Waarom Met Ons Werken", title: "Professionele Begeleiding, Geen Loze Beloftes", points: [{ icon: "", title: "Juridische Samenwerking", desc: "Wij werken direct samen met gekwalificeerde Paraguayaanse advocaten en belastingprofessionals." }, { icon: "", title: "Transparant Proces", desc: "Geen verborgen kosten en geen vage tijdlijnen. U weet in elke fase waar u staat." }, { icon: "", title: "Internationaal Perspectief", desc: "Wij begrijpen grensoverschrijdende complexiteit omdat we het zelf hebben meegemaakt." }, { icon: "", title: "Compliance Eerst", desc: "Elke aanbeveling is gebaseerd op de huidige Paraguayaanse wetgeving. Wij nemen geen shortcuts." }] },
    founder: { tag: "De Oprichter", title: "Echte Begeleiding", p1: "Onze oprichter brengt persoonlijke en professionele ervaring.", p2: "Duidelijke, gestructureerde begeleiding.", cta: "Meer Weten" },
    cta_section: { title: "Klaar om Uw Opties te Verkennen?", sub: "Boek een gratis 20 minuten gesprek.", cta1: "Consultatie Boeken", cta2: "WhatsApp Sturen", cta3: "E-mail Sturen" },
    faq: { tag: "Veelgestelde Vragen", title: "Veelgestelde Vragen", items: [{ q: "Is verblijfsvergunning hetzelfde als fiscale residentie?", a: "Nee. Verbonden maar verschillend." }, { q: "Hoe lang duurt het proces?", a: "Tijdelijk verblijf tot 2 jaar." }, { q: "Welke documenten zijn nodig?", a: "Paspoort, bewijs van binnenkomst, verklaringen, politiecertificaten." }, { q: "Is dit juridisch advies?", a: "Nee. Algemene oriëntatie." }, { q: "Kunt u belastingresultaten garanderen?", a: "Nee. Individuele omstandigheden bepalen uitkomsten." }] },
    footer: { disclaimer: "Deze website biedt algemene informatie en is geen juridisch of fiscaal advies.", col1_title: "Diensten", col2_title: "Bedrijf", col3_title: "Contact", rights: "Alle rechten voorbehouden.", privacy: "Privacybeleid", terms: "Algemene Voorwaarden" },
    landing: { hero_tag: "Verblijf & Belastingplanning", hero_h1_1: "Stop met Teveel Betalen.", hero_h1_2: "Begin met Plannen.", hero_sub: "Paraguay biedt een legitiem, gestructureerd pad.", problem_tag: "Het Probleem", problem_title: "Internationaal Mobiel? Waarschijnlijk een Structuurprobleem", problems: ["Belasting betalen waar u niet meer woont", "Onduidelijke fiscale status", "Geen formele residentie", "Tegenstrijdig advies", "Gemiste kansen"], solution_tag: "De Oplossing", solution_title: "Paraguay: Een Legitieme Optie", solution_points: [{ title: "Territoriaal Systeem", desc: "Belasting op binnenlandse inkomsten." }, { title: "Toegankelijk Verblijf", desc: "Gestructureerd proces." }, { title: "Pad naar Permanentie", desc: "Categoriewijziging mogelijk." }, { title: "Groeiende Economie", desc: "Stabiel klimaat." }], scope_tag: "Wat Wij Doen", scope_title: "Onze Consultancy", do_title: "Wij Helpen Met", do_items: ["Aanvraagbegeleiding", "Fiscale educatie", "Tijdplanning", "Professionele verwijzingen", "Verhuiscoördinatie"], dont_title: "Wij Bieden Niet", dont_items: ["Formeel juridisch advies", "Gegarandeerde resultaten", "Belastingaangiftes", "Juridische vertegenwoordiging", "Automatische vrijstellingen"], video_tag: "Van de Oprichter", video_title: "Direct Horen", video_desc: "Onze oprichter legt het proces uit." },
    svc_residency: { tag: "Verblijfsbegeleiding", title: "Navigeer het Systeem", sub: "Van tijdelijk naar permanent.", sections: [{ title: "Tijdelijk Verblijf", desc: "Tot 2 jaar, verlengbaar." }, { title: "Permanent Verblijf", desc: "Door categoriewijziging." }, { title: "Documentatie", desc: "Individuele checklist." }, { title: "Cédula", desc: "Administratieve ondersteuning." }] },
    svc_tax: { tag: "Belastingconsultatie", title: "Begrijp Uw Fiscale Positie", sub: "Migratie en belasting zijn verschillend.", sections: [{ title: "Fiscale Beoordeling", desc: "DNIT-procedures." }, { title: "Inkomstenbronnen", desc: "Inkomstenmapping." }, { title: "Grensoverschrijdend", desc: "Conflicten begrijpen." }, { title: "Verwijzingen", desc: "Gekwalificeerde professionals." }] },
    svc_relocation: { tag: "Verhuisondersteuning", title: "Praktische Ondersteuning", sub: "Meer dan papierwerk.", sections: [{ title: "Aankomst", desc: "Praktische oriëntatie." }, { title: "Administratie", desc: "Lokale systemen." }, { title: "Netwerk", desc: "Betrouwbare contacten." }, { title: "Ondersteuning", desc: "Doorlopende beschikbaarheid." }] },
    about: { tag: "Over Ons", title: "Professionele Begeleiding", p1: "Opgericht vanwege onbetrouwbare informatie.", p2: "Paraguay biedt echte kansen.", p3: "Direct: begrijpen, beoordelen, begeleiden.", values: [{ title: "Eerlijkheid", desc: "Geen gegarandeerde resultaten." }, { title: "Compliance", desc: "Huidig recht." }, { title: "Globaal", desc: "Grensoverschrijdend." }, { title: "Menselijk", desc: "Elk dossier is een persoon." }] },
    contact: { tag: "Contact", title: "Start het Gesprek", sub: "Reactie binnen 24 uur.", form_title: "Stuur een Bericht", fields: { name: "Volledige Naam", email: "E-mail", nationality: "Nationaliteit", residence: "Huidig Woonland", interest: "Ik ben geïnteresseerd in...", interests: ["Verblijfsbegeleiding", "Belastingplanning", "Verhuisondersteuning", "Algemene Vraag"], timeline: "Tijdlijn", timelines: ["Binnen 3 maanden", "3-6 maanden", "6-12 maanden", "Alleen verkennen"], message: "Uw Bericht", submit: "Versturen" }, whatsapp_title: "WhatsApp", whatsapp_desc: "Snelle vragen via WhatsApp.", whatsapp_cta: "WhatsApp Openen", email_title: "E-mail", email_desc: "Schrijf ons direct.", booking_title: "Consultatie Boeken", booking_desc: "Gratis 20 minuten gesprek.", booking_cta: "Nu Boeken" },
    lead: { title: "Snelle Beoordeling", sub: "Vertel ons in 60 seconden.", fields: { nationality: "Nationaliteit", country: "Huidig Land", income: "Inkomstenbron", incomes: ["In dienst", "Zelfstandig", "Ondernemer", "Beleggingen", "Pensioen", "Anders"], seeking: "Wat zoekt u?", seekings: ["Verblijf", "Belastingplanning", "Beide", "Nog Onzeker"], timeline: "Tijdlijn", timelines: ["Direct", "3 maanden", "3-6 maanden", "Alleen verkennen"], consultation: "Voorkeur", consultations: ["Gratis 20min Gesprek", "Betaalde Sessie"], submit: "Beoordeling Ontvangen" } },
  },
};

// ─── STYLES ─────────────────────────────────────────────────────
const COLORS = {
  purple: "#BB89FF",
  deepPurple: "#4B1478",
  teal: "#40A498",
  dark: "#2A2A2A",
  white: "#FFFFFF",
  offWhite: "#F8F6FA",
  lightGray: "#E8E4ED",
  midGray: "#9A95A3",
};


const IMAGES = {
  hero: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1920&q=80&auto=format",
  people: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80&auto=format",
  skyline: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80&auto=format",
  meeting: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1200&q=80&auto=format",
  city: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1920&q=80&auto=format",
  business: "https://images.unsplash.com/photo-1560472355-536de3962603?w=1200&q=80&auto=format",
  lifestyle: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&q=80&auto=format",
};

// ─── COMPONENTS ─────────────────────────────────────────────────

const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="0" y1="8" x2="14" y2="8"/><polyline points="8 2 14 8 8 14"/></svg>
);

const WhatsAppIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
);

const CalendarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
);

const MailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
);

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#40A498" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="2 8 6 12 14 4"/></svg>
);

const XIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#BB89FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="3" x2="13" y2="13"/><line x1="13" y1="3" x2="3" y2="13"/></svg>
);

const MenuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
);

const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
);

const ChevronDown = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="2 5 7 10 12 5"/></svg>
);

const ConnectUPLogo = ({ size = 36, color = "#4B1478" }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <line x1="50" y1="8" x2="78" y2="22" stroke={color} strokeWidth="3.5" strokeLinecap="round"/>
    <line x1="78" y1="22" x2="78" y2="50" stroke={color} strokeWidth="3.5" strokeLinecap="round"/>
    <line x1="50" y1="8" x2="22" y2="22" stroke={color} strokeWidth="3.5" strokeLinecap="round"/>
    <line x1="22" y1="22" x2="22" y2="50" stroke={color} strokeWidth="3.5" strokeLinecap="round"/>
    <line x1="22" y1="50" x2="50" y2="64" stroke={color} strokeWidth="3.5" strokeLinecap="round"/>
    <line x1="78" y1="50" x2="50" y2="64" stroke={color} strokeWidth="3.5" strokeLinecap="round"/>
    <line x1="22" y1="50" x2="22" y2="78" stroke={color} strokeWidth="3.5" strokeLinecap="round"/>
    <line x1="22" y1="78" x2="50" y2="92" stroke={color} strokeWidth="3.5" strokeLinecap="round"/>
    <line x1="50" y1="64" x2="50" y2="92" stroke={color} strokeWidth="3.5" strokeLinecap="round"/>
    <line x1="78" y1="50" x2="78" y2="78" stroke={color} strokeWidth="3.5" strokeLinecap="round"/>
    <line x1="78" y1="78" x2="50" y2="92" stroke={color} strokeWidth="3.5" strokeLinecap="round"/>
    <line x1="50" y1="36" x2="50" y2="64" stroke={color} strokeWidth="3.5" strokeLinecap="round"/>
    <line x1="50" y1="36" x2="22" y2="50" stroke={color} strokeWidth="3.5" strokeLinecap="round"/>
    <line x1="50" y1="36" x2="78" y2="50" stroke={color} strokeWidth="3.5" strokeLinecap="round"/>
    <circle cx="50" cy="8" r="4.5" fill={color}/>
    <circle cx="78" cy="22" r="4.5" fill={color}/>
    <circle cx="22" cy="22" r="4.5" fill={color}/>
    <circle cx="78" cy="50" r="4.5" fill={color}/>
    <circle cx="22" cy="50" r="4.5" fill={color}/>
    <circle cx="50" cy="64" r="4.5" fill={color}/>
    <circle cx="50" cy="36" r="4.5" fill={color}/>
    <circle cx="22" cy="78" r="4.5" fill={color}/>
    <circle cx="78" cy="78" r="4.5" fill={color}/>
    <circle cx="50" cy="92" r="4.5" fill={color}/>
  </svg>
);

// ─── LAYOUT COMPONENTS ──────────────────────────────────────────

function Section({ children, bg = "transparent", className = "", id = "" }) {
  return (
    <section id={id} style={{ background: bg, padding: "80px 0" }} className={className}>
      <div style={{ maxWidth: 1140, margin: "0 auto", padding: "0 24px" }}>
        {children}
      </div>
    </section>
  );
}

function Tag({ children }) {
  return (
    <span style={{
      display: "inline-block", padding: "6px 16px", borderRadius: 100,
      background: `${COLORS.purple}15`, color: COLORS.deepPurple,
      fontSize: 12, fontWeight: 500, letterSpacing: "0.06em", marginBottom: 16,
      textTransform: "uppercase",
    }}>{children}</span>
  );
}

function SectionTitle({ children, light = false }) {
  return (
    <h2 style={{
      fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 600,
      color: light ? COLORS.white : COLORS.dark, lineHeight: 1.2,
      marginBottom: 20, letterSpacing: "-0.02em",
    }}>{children}</h2>
  );
}

function BtnPrimary({ children, onClick, icon, style = {} }) {
  return (
    <button onClick={onClick} style={{
      display: "inline-flex", alignItems: "center", gap: 10,
      padding: "14px 28px", borderRadius: 10, border: "none",
      background: COLORS.deepPurple, color: COLORS.white,
      fontSize: 15, fontWeight: 600, cursor: "pointer",
      transition: "all 0.2s", ...style,
    }}
    onMouseEnter={e => { e.target.style.background = "#5D1A94"; e.target.style.transform = "translateY(-1px)"; }}
    onMouseLeave={e => { e.target.style.background = COLORS.deepPurple; e.target.style.transform = "translateY(0)"; }}
    >{icon}{children}</button>
  );
}

function BtnSecondary({ children, onClick, icon, style = {} }) {
  return (
    <button onClick={onClick} style={{
      display: "inline-flex", alignItems: "center", gap: 10,
      padding: "14px 28px", borderRadius: 10,
      border: `2px solid ${COLORS.teal}`, background: "transparent",
      color: COLORS.teal, fontSize: 15, fontWeight: 600,
      cursor: "pointer", transition: "all 0.2s", ...style,
    }}
    onMouseEnter={e => { e.target.style.background = COLORS.teal; e.target.style.color = COLORS.white; }}
    onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = COLORS.teal; }}
    >{icon}{children}</button>
  );
}

function BtnOutline({ children, onClick, icon, style = {} }) {
  return (
    <button onClick={onClick} style={{
      display: "inline-flex", alignItems: "center", gap: 10,
      padding: "14px 28px", borderRadius: 10,
      border: `2px solid ${COLORS.purple}40`, background: "transparent",
      color: COLORS.deepPurple, fontSize: 15, fontWeight: 600,
      cursor: "pointer", transition: "all 0.2s", ...style,
    }}
    onMouseEnter={e => { e.target.style.borderColor = COLORS.purple; }}
    onMouseLeave={e => { e.target.style.borderColor = `${COLORS.purple}40`; }}
    >{icon}{children}</button>
  );
}

// ─── NAVBAR ─────────────────────────────────────────────────────

function Navbar({ lang, setLang, page, setPage }) {
  const t = T[lang].nav;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const navLinks = [
    { key: "home", label: t.home },
    { key: "landing", label: t.residency },
    { key: "svc_business", label: t.business },
    { key: "about", label: t.about },
    { key: "faq", label: t.faq },
    { key: "contact", label: t.contact },
  ];

  const langLabels = { en: "EN", pt: "PT", es: "ES", de: "DE", nl: "NL" };

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrolled ? "rgba(255,255,255,0.97)" : "rgba(255,255,255,0.92)",
        backdropFilter: "blur(20px)", borderBottom: scrolled ? `1px solid ${COLORS.lightGray}` : "1px solid transparent",
        transition: "all 0.3s",
      }}>
        <div style={{ maxWidth: 1140, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
          <div onClick={() => setPage("home")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
            <ConnectUPLogo size={34} color={COLORS.deepPurple} />
            <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
              <span style={{ fontWeight: 600, fontSize: 17, color: COLORS.dark, letterSpacing: "-0.02em" }}>Connect<span style={{ color: COLORS.deepPurple }}>UP</span></span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div style={{ display: "flex", alignItems: "center", gap: 32 }} className="desktop-nav">
            {navLinks.map(l => (
              <span key={l.key} onClick={() => setPage(l.key)} style={{
                fontSize: 14, fontWeight: page === l.key ? 600 : 500,
                color: page === l.key ? COLORS.deepPurple : COLORS.dark,
                cursor: "pointer", transition: "color 0.2s", position: "relative",
                paddingBottom: 2, borderBottom: page === l.key ? `2px solid ${COLORS.purple}` : "2px solid transparent",
              }}>{l.label}</span>
            ))}

            {/* Lang Switcher */}
            <div style={{ position: "relative" }}>
              <button onClick={() => setLangOpen(!langOpen)} style={{
                display: "flex", alignItems: "center", gap: 6,
                padding: "6px 12px", borderRadius: 8, border: `1px solid ${COLORS.lightGray}`,
                background: COLORS.white, fontSize: 13, fontWeight: 600, color: COLORS.dark,
                cursor: "pointer",
              }}>
                {langLabels[lang]} <ChevronDown />
              </button>
              {langOpen && (
                <div style={{
                  position: "absolute", top: "calc(100% + 8px)", right: 0,
                  background: COLORS.white, borderRadius: 10, boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
                  border: `1px solid ${COLORS.lightGray}`, overflow: "hidden", minWidth: 100,
                }}>
                  {Object.keys(langLabels).map(k => (
                    <div key={k} onClick={() => { setLang(k); setLangOpen(false); }} style={{
                      padding: "10px 16px", fontSize: 13, fontWeight: lang === k ? 700 : 500,
                      color: lang === k ? COLORS.deepPurple : COLORS.dark,
                      cursor: "pointer", background: lang === k ? `${COLORS.purple}10` : "transparent",
                    }}>{langLabels[k]}</div>
                  ))}
                </div>
              )}
            </div>

            <BtnPrimary onClick={() => window.open("https://wa.me/595000000000", "_blank")} style={{ padding: "10px 20px", fontSize: 13 }}>
              <CalendarIcon /> {T[lang].hero.cta1}
            </BtnPrimary>
          </div>

          {/* Mobile Toggle */}
          <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} style={{
            display: "none", background: "none", border: "none", cursor: "pointer", color: COLORS.dark,
          }}>
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="mobile-menu" style={{
            position: "absolute", top: 72, left: 0, right: 0,
            background: COLORS.white, borderBottom: `1px solid ${COLORS.lightGray}`,
            padding: "16px 24px 24px", boxShadow: "0 8px 32px rgba(0,0,0,0.08)",
          }}>
            {navLinks.map(l => (
              <div key={l.key} onClick={() => { setPage(l.key); setMobileOpen(false); }} style={{
                padding: "12px 0", fontSize: 15, fontWeight: page === l.key ? 700 : 500,
                color: page === l.key ? COLORS.deepPurple : COLORS.dark, cursor: "pointer",
                borderBottom: `1px solid ${COLORS.lightGray}20`,
              }}>{l.label}</div>
            ))}
            <div style={{ display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
              {Object.keys(langLabels).map(k => (
                <button key={k} onClick={() => { setLang(k); }} style={{
                  padding: "6px 14px", borderRadius: 6, fontSize: 12, fontWeight: 600,
                  border: lang === k ? `2px solid ${COLORS.deepPurple}` : `1px solid ${COLORS.lightGray}`,
                  background: lang === k ? `${COLORS.purple}15` : COLORS.white,
                  color: lang === k ? COLORS.deepPurple : COLORS.midGray, cursor: "pointer",
                }}>{langLabels[k]}</button>
              ))}
            </div>
            <BtnPrimary onClick={() => { window.open("https://wa.me/595000000000", "_blank"); setMobileOpen(false); }} style={{ marginTop: 16, width: "100%", justifyContent: "center" }}>
              {T[lang].hero.cta1}
            </BtnPrimary>
          </div>
        )}
      </nav>

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
    </>
  );
}

// ─── STICKY MOBILE CTA ─────────────────────────────────────────

function StickyCTA({ lang, setPage }) {
  const t = T[lang];
  return (
    <>
      <div className="sticky-cta" style={{
        position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 999,
        background: "rgba(255,255,255,0.97)", backdropFilter: "blur(20px)",
        borderTop: `1px solid ${COLORS.lightGray}`, padding: "12px 16px",
        display: "none", gap: 10,
      }}>
        <button onClick={() => window.open("https://wa.me/595000000000", "_blank")} style={{
          flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          padding: "12px 0", borderRadius: 8, border: "none",
          background: "#25D366", color: COLORS.white, fontSize: 14, fontWeight: 600, cursor: "pointer",
        }}>
          <WhatsAppIcon /> WhatsApp
        </button>
        <button onClick={() => window.open("https://wa.me/595000000000", "_blank")} style={{
          flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          padding: "12px 0", borderRadius: 8, border: "none",
          background: COLORS.deepPurple, color: COLORS.white, fontSize: 14, fontWeight: 600, cursor: "pointer",
        }}>
          <CalendarIcon /> {t.hero.cta1}
        </button>
      </div>
      <style>{`@media (max-width: 900px) { .sticky-cta { display: flex !important; } }`}</style>
    </>
  );
}

// ─── FOOTER ─────────────────────────────────────────────────────

function Footer({ lang, setPage }) {
  const t = T[lang].footer;
  const nav = T[lang].nav;
  return (
    <footer style={{ background: COLORS.dark, color: COLORS.white, padding: "64px 0 0" }}>
      <div style={{ maxWidth: 1140, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 48, marginBottom: 48 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <ConnectUPLogo size={32} color={COLORS.purple} />
              <span style={{ fontWeight: 600, fontSize: 17 }}>Connect<span style={{ color: COLORS.purple }}>UP</span></span>
            </div>
          </div>
          <div>
            <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16, color: COLORS.purple }}>{t.col1_title}</h4>
            {[{ p: "svc_residency", l: T[lang].svc_residency?.tag }, { p: "svc_tax", l: T[lang].svc_tax?.tag }, { p: "svc_business", l: T[lang].svc_business?.tag }, { p: "svc_relocation", l: T[lang].svc_relocation?.tag }].map(s => (
              <div key={s.p} onClick={() => setPage(s.p)} style={{ fontSize: 14, color: COLORS.midGray, padding: "6px 0", cursor: "pointer" }}>{s.l}</div>
            ))}
          </div>
          <div>
            <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16, color: COLORS.purple }}>{t.col2_title}</h4>
            {[{ p: "about", l: nav.about }, { p: "faq", l: nav.faq }, { p: "contact", l: nav.contact }].map(s => (
              <div key={s.p} onClick={() => setPage(s.p)} style={{ fontSize: 14, color: COLORS.midGray, padding: "6px 0", cursor: "pointer" }}>{s.l}</div>
            ))}
          </div>
          <div>
            <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16, color: COLORS.purple }}>{t.col3_title}</h4>
            <div style={{ fontSize: 14, color: COLORS.midGray, padding: "6px 0" }}>info@connectup.com.py</div>
            <div style={{ fontSize: 14, color: COLORS.midGray, padding: "6px 0" }}>+595 000 000 000</div>
            <div style={{ fontSize: 14, color: COLORS.midGray, padding: "6px 0" }}>Asunción, Paraguay</div>
          </div>
        </div>
        <div style={{ borderTop: `1px solid ${COLORS.white}15`, padding: "24px 0", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <span style={{ fontSize: 13, color: COLORS.midGray }}>© 2026 ConnectUP Advisory. {t.rights}</span>
          <div style={{ display: "flex", gap: 24 }}>
            <span style={{ fontSize: 13, color: COLORS.midGray, cursor: "pointer" }}>{t.privacy}</span>
            <span style={{ fontSize: 13, color: COLORS.midGray, cursor: "pointer" }}>{t.terms}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── HOME PAGE ──────────────────────────────────────────────────

function HomePage({ lang, setPage }) {
  const t = T[lang];
  return (
    <div>
      {/* Hero */}
      <section style={{
        minHeight: "92vh", display: "flex", alignItems: "center",
        background: COLORS.dark,
        position: "relative", overflow: "hidden",
      }}>
        {/* Background image */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${IMAGES.hero})`, backgroundSize: "cover", backgroundPosition: "center" }} />
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(165deg, ${COLORS.dark}F0 0%, #1a0a2eE8 40%, ${COLORS.deepPurple}D0 100%)` }} />
        {/* Glow orbs */}
        <div style={{ position: "absolute", top: "10%", right: "15%", width: 400, height: 400, borderRadius: "50%", background: `${COLORS.purple}15`, filter: "blur(100px)" }} />
        <div style={{ position: "absolute", bottom: "10%", left: "10%", width: 300, height: 300, borderRadius: "50%", background: `${COLORS.teal}10`, filter: "blur(80px)" }} />

        <div style={{ maxWidth: 1140, margin: "0 auto", padding: "120px 24px 80px", position: "relative", zIndex: 1 }}>
          <div style={{ maxWidth: 700 }}>
            <Tag>{t.hero.tag}</Tag>
            <h1 style={{ fontSize: "clamp(36px, 6vw, 64px)", fontWeight: 600, color: COLORS.white, lineHeight: 1.1, letterSpacing: "-0.03em", margin: "16px 0 24px" }}>
              {t.hero.h1_1}<br />
              <span style={{ color: COLORS.purple }}>{t.hero.h1_2}</span><br />
              {t.hero.h1_3}
            </h1>
            <p style={{ fontSize: "clamp(16px, 2vw, 19px)", color: `${COLORS.white}B0`, lineHeight: 1.7, maxWidth: 560, marginBottom: 40 }}>
              {t.hero.sub}
            </p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <BtnPrimary onClick={() => window.open("https://wa.me/595000000000", "_blank")} icon={<CalendarIcon />} style={{ background: COLORS.teal, fontSize: 16, padding: "16px 32px" }}>
                {t.hero.cta1}
              </BtnPrimary>
              <BtnSecondary onClick={() => window.open("https://wa.me/595000000000", "_blank")} icon={<WhatsAppIcon />} style={{ borderColor: `${COLORS.white}40`, color: COLORS.white, fontSize: 16, padding: "16px 32px" }}>
                {t.hero.cta2}
              </BtnSecondary>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section - Second after Hero */}
      <section style={{ position: "relative", overflow: "hidden", padding: "80px 0" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${IMAGES.lifestyle})`, backgroundSize: "cover", backgroundPosition: "center", opacity: 0.06 }} />
        <div style={{ maxWidth: 1140, margin: "0 auto", padding: "0 24px", position: "relative" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 48, alignItems: "center" }}>
            <div style={{ aspectRatio: "16/9", borderRadius: 16, overflow: "hidden", position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${IMAGES.meeting})`, backgroundSize: "cover", backgroundPosition: "center" }} />
              <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${COLORS.dark}90, ${COLORS.deepPurple}70)` }} />
              <div style={{ width: 72, height: 72, borderRadius: "50%", background: `${COLORS.white}20`, backdropFilter: "blur(10px)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", position: "relative", zIndex: 1 }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill={COLORS.white}><polygon points="5 3 19 12 5 21 5 3"/></svg>
              </div>
            </div>
            <div>
              <Tag>{t.video ? t.video.tag : t.founder.tag}</Tag>
              <SectionTitle>{t.video ? t.video.title : t.founder.title}</SectionTitle>
              <p style={{ fontSize: 15, color: COLORS.midGray, lineHeight: 1.8, marginBottom: 24, fontWeight: 400 }}>{t.video ? t.video.desc : t.founder.p1}</p>
              <BtnPrimary onClick={() => window.open("https://wa.me/595000000000", "_blank")} icon={<CalendarIcon />}>{lang === "en" ? "Book Consultation" : t.hero.cta1}</BtnPrimary>
            </div>
          </div>
        </div>
      </section>

      {/* Globally Mobile Individuals - Beautiful Section */}
      <section style={{ position: "relative", overflow: "hidden", padding: "100px 0" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${IMAGES.city})`, backgroundSize: "cover", backgroundPosition: "center" }} />
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${COLORS.dark}F2 0%, ${COLORS.deepPurple}E0 100%)` }} />
        <div style={{ maxWidth: 1140, margin: "0 auto", padding: "0 24px", position: "relative", zIndex: 1 }}>
          <div style={{ textAlign: "center", marginBottom: 20 }}>
            <span style={{ display: "inline-block", padding: "6px 16px", borderRadius: 100, background: `${COLORS.purple}20`, color: COLORS.purple, fontSize: 13, fontWeight: 500, letterSpacing: "0.06em", marginBottom: 16, textTransform: "uppercase" }}>{t.whois.tag}</span>
            <SectionTitle light>{t.whois.title}</SectionTitle>
            {t.whois.sub && <p style={{ fontSize: 15, color: `${COLORS.white}A0`, lineHeight: 1.7, maxWidth: 640, margin: "0 auto 48px", fontWeight: 400 }}>{t.whois.sub}</p>}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 20 }}>
            {t.whois.profiles.map((p, i) => (
              <div key={i} style={{ background: `${COLORS.white}0A`, backdropFilter: "blur(12px)", borderRadius: 16, padding: 28, border: `1px solid ${COLORS.white}15`, transition: "all 0.3s" }}>
                <div style={{ marginBottom: 16 }}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={COLORS.purple} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></div>
                <h3 style={{ fontSize: 16, fontWeight: 600, color: COLORS.white, marginBottom: 8 }}>{p.title}</h3>
                <p style={{ fontSize: 13, color: `${COLORS.white}90`, lineHeight: 1.6, fontWeight: 400 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Business / Companies Section */}
      {t.business && <Section bg={COLORS.offWhite}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <Tag>{t.business.tag}</Tag>
          <SectionTitle>{t.business.title}</SectionTitle>
          <p style={{ fontSize: 15, color: COLORS.midGray, lineHeight: 1.7, maxWidth: 600, margin: "0 auto", fontWeight: 400 }}>{t.business.sub}</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 20 }}>
          {t.business.cards.map((c, i) => (
            <div key={i} onClick={() => setPage("svc_business")} style={{ background: COLORS.white, borderRadius: 16, padding: 28, border: `1px solid ${COLORS.lightGray}`, cursor: "pointer", transition: "all 0.3s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = COLORS.teal; e.currentTarget.style.transform = "translateY(-3px)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = COLORS.lightGray; e.currentTarget.style.transform = "translateY(0)"; }}>
              <h3 style={{ fontSize: 16, fontWeight: 600, color: COLORS.dark, marginBottom: 8 }}>{c.title}</h3>
              <p style={{ fontSize: 13, color: COLORS.midGray, lineHeight: 1.6, fontWeight: 400 }}>{c.desc}</p>
            </div>
          ))}
        </div>
      </Section>}

      {/* Pathways */}
      <Section bg={COLORS.white}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <Tag>{t.paths.tag}</Tag>
          <SectionTitle>{t.paths.title}</SectionTitle>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
          {t.paths.cards.map((c, i) => (
            <div key={i} onClick={() => setPage(`svc_${c.link}`)} style={{
              background: COLORS.white, borderRadius: 16, padding: 36,
              border: `1px solid ${COLORS.lightGray}`, cursor: "pointer",
              transition: "all 0.3s", position: "relative", overflow: "hidden",
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = COLORS.purple; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 12px 40px ${COLORS.purple}15`; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = COLORS.lightGray; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
            >
              <div style={{ marginBottom: 16 }}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={COLORS.deepPurple} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg></div>
              <h3 style={{ fontSize: 20, fontWeight: 600, color: COLORS.dark, marginBottom: 12 }}>{c.title}</h3>
              <p style={{ fontSize: 14, color: COLORS.midGray, lineHeight: 1.7, marginBottom: 20 }}>{c.desc}</p>
              <span style={{ fontSize: 14, fontWeight: 600, color: COLORS.deepPurple, display: "flex", alignItems: "center", gap: 8 }}>
                {lang === "en" ? "Learn more" : lang === "pt" ? "Saiba mais" : lang === "es" ? "Saber más" : lang === "de" ? "Mehr erfahren" : "Meer weten"} <ArrowRight />
              </span>
            </div>
          ))}
        </div>
      </Section>

      {/* Process */}
      <section style={{ padding: "80px 0", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${IMAGES.skyline})`, backgroundSize: "cover", backgroundPosition: "center" }} />
      <div style={{ position: "absolute", inset: 0, background: `${COLORS.dark}F5` }} />
      <div style={{ maxWidth: 1140, margin: "0 auto", padding: "0 24px", position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span style={{ display: "inline-block", padding: "6px 16px", borderRadius: 100, background: `${COLORS.purple}20`, color: COLORS.purple, fontSize: 12, fontWeight: 500, letterSpacing: "0.06em", marginBottom: 16, textTransform: "uppercase" }}>{t.process.tag}</span>
          <SectionTitle light>{t.process.title}</SectionTitle>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 0, maxWidth: 700, margin: "0 auto" }}>
          {t.process.steps.map((s, i) => (
            <div key={i} style={{ display: "flex", gap: 24, position: "relative" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center",
                  background: `linear-gradient(135deg, ${COLORS.deepPurple}, ${COLORS.purple})`,
                  color: COLORS.white, fontSize: 14, fontWeight: 600, flexShrink: 0,
                }}>{s.n}</div>
                {i < t.process.steps.length - 1 && <div style={{ width: 2, flex: 1, background: `${COLORS.purple}30`, minHeight: 40 }} />}
              </div>
              <div style={{ paddingBottom: 32 }}>
                <h3 style={{ fontSize: 18, fontWeight: 600, color: COLORS.white, marginBottom: 6 }}>{s.title}</h3>
                <p style={{ fontSize: 14, color: `${COLORS.white}90`, lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

      {/* Trust */}
      <Section bg={COLORS.offWhite}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <Tag>{t.trust.tag}</Tag>
          <SectionTitle>{t.trust.title}</SectionTitle>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24 }}>
          {t.trust.points.map((p, i) => (
            <div key={i} style={{
              background: COLORS.white, borderRadius: 16, padding: 32,
              borderLeft: `4px solid ${i % 2 === 0 ? COLORS.teal : COLORS.purple}`,
            }}>
              <div style={{ marginBottom: 12 }}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={i % 2 === 0 ? COLORS.teal : COLORS.purple} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div>
              <h3 style={{ fontSize: 17, fontWeight: 600, color: COLORS.dark, marginBottom: 8 }}>{p.title}</h3>
              <p style={{ fontSize: 14, color: COLORS.midGray, lineHeight: 1.6 }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Founder */}
      <Section bg={COLORS.white}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 48, alignItems: "center" }}>
          <div>
            <div style={{
              width: "100%", aspectRatio: "4/3", borderRadius: 20, overflow: "hidden",
              background: `linear-gradient(135deg, ${COLORS.deepPurple}30, ${COLORS.teal}20)`,
              display: "flex", alignItems: "center", justifyContent: "center",
              border: `1px solid ${COLORS.lightGray}`,
            }}>
              <div style={{
                width: 80, height: 80, borderRadius: "50%", background: `${COLORS.purple}30`,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={COLORS.deepPurple} strokeWidth="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              </div>
            </div>
          </div>
          <div>
            <Tag>{t.founder.tag}</Tag>
            <SectionTitle>{t.founder.title}</SectionTitle>
            <p style={{ fontSize: 15, color: COLORS.midGray, lineHeight: 1.8, marginBottom: 12 }}>{t.founder.p1}</p>
            <p style={{ fontSize: 15, color: COLORS.midGray, lineHeight: 1.8, marginBottom: 24 }}>{t.founder.p2}</p>
            <BtnOutline onClick={() => setPage("about")} icon={<ArrowRight />}>{t.founder.cta}</BtnOutline>
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <CTABanner lang={lang} setPage={setPage} />

      {/* FAQ Teaser */}
      <Section bg={COLORS.offWhite}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <Tag>{t.faq.tag}</Tag>
          <SectionTitle>{t.faq.title}</SectionTitle>
        </div>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          {t.faq.items.slice(0, 4).map((item, i) => (
            <FAQItem key={i} q={item.q} a={item.a} />
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 32 }}>
          <BtnOutline onClick={() => setPage("faq")}>{lang === "en" ? "View All Questions" : lang === "pt" ? "Ver Todas as Perguntas" : lang === "es" ? "Ver Todas las Preguntas" : lang === "de" ? "Alle Fragen Anzeigen" : "Alle Vragen Bekijken"} <ArrowRight /></BtnOutline>
        </div>
      </Section>
    </div>
  );
}

// ─── FAQ Item ───────────────────────────────────────────────────

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{
      borderBottom: `1px solid ${COLORS.lightGray}`, marginBottom: 0,
    }}>
      <button onClick={() => setOpen(!open)} style={{
        width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "20px 0", background: "none", border: "none", cursor: "pointer", textAlign: "left",
      }}>
        <span style={{ fontSize: 16, fontWeight: 600, color: COLORS.dark, paddingRight: 16 }}>{q}</span>
        <span style={{
          transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.3s",
          flexShrink: 0, color: COLORS.purple,
        }}><ChevronDown /></span>
      </button>
      <div style={{
        maxHeight: open ? 400 : 0, overflow: "hidden", transition: "max-height 0.3s ease",
      }}>
        <p style={{ fontSize: 14, color: COLORS.midGray, lineHeight: 1.7, paddingBottom: 20 }}>{a}</p>
      </div>
    </div>
  );
}

// ─── CTA Banner ─────────────────────────────────────────────────

function CTABanner({ lang, setPage }) {
  const t = T[lang].cta_section;
  return (
    <section style={{
      background: `linear-gradient(135deg, ${COLORS.deepPurple}, #2d0a4e)`,
      padding: "80px 0", position: "relative", overflow: "hidden",
    }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${IMAGES.skyline})`, backgroundSize: "cover", backgroundPosition: "center", opacity: 0.08 }} />
      <div style={{ position: "absolute", top: "-20%", right: "-10%", width: 500, height: 500, borderRadius: "50%", background: `${COLORS.purple}15`, filter: "blur(80px)" }} />
      <div style={{ maxWidth: 700, margin: "0 auto", padding: "0 24px", textAlign: "center", position: "relative", zIndex: 1 }}>
        <h2 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 600, color: COLORS.white, marginBottom: 16, lineHeight: 1.2, letterSpacing: "-0.02em" }}>{t.title}</h2>
        <p style={{ fontSize: 16, color: `${COLORS.white}B0`, lineHeight: 1.7, marginBottom: 36 }}>{t.sub}</p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <BtnPrimary onClick={() => window.open("https://wa.me/595000000000", "_blank")} icon={<CalendarIcon />} style={{ background: COLORS.teal, padding: "16px 28px" }}>{t.cta1}</BtnPrimary>
          <BtnSecondary onClick={() => window.open("https://wa.me/595000000000", "_blank")} icon={<WhatsAppIcon />} style={{ borderColor: `${COLORS.white}40`, color: COLORS.white }}>{t.cta2}</BtnSecondary>
          <BtnOutline onClick={() => window.open("mailto:info@connectup.com.py")} icon={<MailIcon />} style={{ borderColor: `${COLORS.white}25`, color: `${COLORS.white}C0` }}>{t.cta3}</BtnOutline>
        </div>
      </div>
    </section>
  );
}

// ─── LANDING PAGE ───────────────────────────────────────────────

function LandingPage({ lang, setPage }) {
  const t = T[lang].landing;
  const faq = T[lang].faq;
  return (
    <div>
      {/* Hero */}
      <section style={{
        minHeight: "88vh", display: "flex", alignItems: "center",
        background: `linear-gradient(165deg, ${COLORS.dark} 0%, #1a0a2e 50%, ${COLORS.deepPurple}CC 100%)`,
        position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.04, backgroundImage: `radial-gradient(${COLORS.purple} 1px, transparent 1px)`, backgroundSize: "32px 32px" }} />
        <div style={{ position: "absolute", top: "20%", right: "10%", width: 350, height: 350, borderRadius: "50%", background: `${COLORS.teal}12`, filter: "blur(100px)" }} />
        <div style={{ maxWidth: 1140, margin: "0 auto", padding: "120px 24px 80px", position: "relative", zIndex: 1 }}>
          <div style={{ maxWidth: 660 }}>
            <Tag>{t.hero_tag}</Tag>
            <h1 style={{ fontSize: "clamp(34px, 5.5vw, 58px)", fontWeight: 600, color: COLORS.white, lineHeight: 1.1, letterSpacing: "-0.03em", margin: "16px 0 24px" }}>
              {t.hero_h1_1}<br />
              <span style={{ color: COLORS.teal }}>{t.hero_h1_2}</span>
            </h1>
            <p style={{ fontSize: "clamp(16px, 2vw, 18px)", color: `${COLORS.white}B0`, lineHeight: 1.7, maxWidth: 520, marginBottom: 40 }}>{t.hero_sub}</p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <BtnPrimary onClick={() => window.open("https://wa.me/595000000000", "_blank")} icon={<CalendarIcon />} style={{ background: COLORS.teal, padding: "16px 28px" }}>{T[lang].hero.cta1}</BtnPrimary>
              <BtnSecondary onClick={() => window.open("https://wa.me/595000000000", "_blank")} icon={<WhatsAppIcon />} style={{ borderColor: `${COLORS.white}40`, color: COLORS.white }}>{T[lang].hero.cta2}</BtnSecondary>
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <Section bg={COLORS.offWhite}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <Tag>{t.problem_tag}</Tag>
          <SectionTitle>{t.problem_title}</SectionTitle>
          <div style={{ marginTop: 32 }}>
            {t.problems.map((p, i) => (
              <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start", padding: "14px 0", borderBottom: `1px solid ${COLORS.lightGray}40` }}>
                <div style={{ width: 24, height: 24, borderRadius: 6, background: `${COLORS.purple}15`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                  <span style={{ color: COLORS.deepPurple, fontSize: 14, fontWeight: 600 }}>{i + 1}</span>
                </div>
                <p style={{ fontSize: 15, color: COLORS.dark, lineHeight: 1.6 }}>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Solution */}
      <Section bg={COLORS.white}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <Tag>{t.solution_tag}</Tag>
          <SectionTitle>{t.solution_title}</SectionTitle>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24 }}>
          {t.solution_points.map((p, i) => (
            <div key={i} style={{
              background: COLORS.offWhite, borderRadius: 16, padding: 32,
              borderTop: `3px solid ${i % 2 === 0 ? COLORS.teal : COLORS.purple}`,
            }}>
              <h3 style={{ fontSize: 17, fontWeight: 600, color: COLORS.dark, marginBottom: 10 }}>{p.title}</h3>
              <p style={{ fontSize: 14, color: COLORS.midGray, lineHeight: 1.6 }}>{p.desc}</p>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 40 }}>
          <BtnPrimary onClick={() => window.open("https://wa.me/595000000000", "_blank")} icon={<CalendarIcon />}>{T[lang].hero.cta1}</BtnPrimary>
        </div>
      </Section>

      {/* Scope */}
      <Section bg={COLORS.dark}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <span style={{ display: "inline-block", padding: "6px 16px", borderRadius: 100, background: `${COLORS.teal}20`, color: COLORS.teal, fontSize: 12, fontWeight: 500, letterSpacing: "0.06em", marginBottom: 16, textTransform: "uppercase" }}>{t.scope_tag}</span>
          <SectionTitle light>{t.scope_title}</SectionTitle>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 32 }}>
          <div style={{ background: `${COLORS.white}08`, borderRadius: 16, padding: 32, border: `1px solid ${COLORS.teal}30` }}>
            <h3 style={{ fontSize: 18, fontWeight: 600, color: COLORS.teal, marginBottom: 20 }}>{t.do_title}</h3>
            {t.do_items.map((item, i) => (
              <div key={i} style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px 0" }}>
                <CheckIcon />
                <span style={{ fontSize: 14, color: `${COLORS.white}D0` }}>{item}</span>
              </div>
            ))}
          </div>
          <div style={{ background: `${COLORS.white}08`, borderRadius: 16, padding: 32, border: `1px solid ${COLORS.purple}30` }}>
            <h3 style={{ fontSize: 18, fontWeight: 600, color: COLORS.purple, marginBottom: 20 }}>{t.dont_title}</h3>
            {t.dont_items.map((item, i) => (
              <div key={i} style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px 0" }}>
                <XIcon />
                <span style={{ fontSize: 14, color: `${COLORS.white}D0` }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Video Section */}
      <Section bg={COLORS.offWhite}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 48, alignItems: "center" }}>
          <div>
            <Tag>{t.video_tag}</Tag>
            <SectionTitle>{t.video_title}</SectionTitle>
            <p style={{ fontSize: 15, color: COLORS.midGray, lineHeight: 1.8, marginBottom: 24 }}>{t.video_desc}</p>
            <BtnPrimary onClick={() => window.open("https://wa.me/595000000000", "_blank")} icon={<CalendarIcon />}>{lang === "en" ? "Book Consultation" : T[lang].hero.cta1}</BtnPrimary>
          </div>
          <div style={{
            aspectRatio: "16/9", borderRadius: 16, overflow: "hidden",
            background: `linear-gradient(135deg, ${COLORS.dark}, ${COLORS.deepPurple}80)`,
            display: "flex", alignItems: "center", justifyContent: "center",
            border: `1px solid ${COLORS.lightGray}`,
          }}>
            <div style={{ width: 72, height: 72, borderRadius: "50%", background: `${COLORS.white}20`, backdropFilter: "blur(10px)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill={COLORS.white}><polygon points="5 3 19 12 5 21 5 3"/></svg>
            </div>
          </div>
        </div>
      </Section>

      {/* Process */}
      <Section bg={COLORS.white}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <Tag>{T[lang].process.tag}</Tag>
          <SectionTitle>{T[lang].process.title}</SectionTitle>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 0, maxWidth: 700, margin: "0 auto" }}>
          {T[lang].process.steps.map((s, i) => (
            <div key={i} style={{ display: "flex", gap: 24, position: "relative" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", background: `linear-gradient(135deg, ${COLORS.deepPurple}, ${COLORS.purple})`, color: COLORS.white, fontSize: 14, fontWeight: 600, flexShrink: 0 }}>{s.n}</div>
                {i < T[lang].process.steps.length - 1 && <div style={{ width: 2, flex: 1, background: `${COLORS.purple}30`, minHeight: 40 }} />}
              </div>
              <div style={{ paddingBottom: 32 }}>
                <h3 style={{ fontSize: 18, fontWeight: 600, color: COLORS.dark, marginBottom: 6 }}>{s.title}</h3>
                <p style={{ fontSize: 14, color: COLORS.midGray, lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section bg={COLORS.offWhite}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <Tag>{faq.tag}</Tag>
          <SectionTitle>{faq.title}</SectionTitle>
        </div>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          {faq.items.map((item, i) => (
            <FAQItem key={i} q={item.q} a={item.a} />
          ))}
        </div>
      </Section>

      <CTABanner lang={lang} setPage={setPage} />
    </div>
  );
}

// ─── SERVICE PAGE ───────────────────────────────────────────────

function ServicePage({ lang, setPage, serviceKey }) {
  const t = T[lang][serviceKey];
  if (!t) return null;
  return (
    <div>
      <section style={{ position: "relative", overflow: "hidden", padding: "140px 0 80px" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${IMAGES.skyline})`, backgroundSize: "cover", backgroundPosition: "center" }} />
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(165deg, ${COLORS.dark}F0 0%, ${COLORS.deepPurple}DD 100%)` }} />
        <div style={{ maxWidth: 1140, margin: "0 auto", padding: "0 24px", position: "relative", zIndex: 1 }}>
          <Tag>{t.tag}</Tag>
          <h1 style={{ fontSize: "clamp(30px, 5vw, 48px)", fontWeight: 600, color: COLORS.white, lineHeight: 1.15, letterSpacing: "-0.02em", margin: "16px 0 16px", maxWidth: 600 }}>{t.title}</h1>
          <p style={{ fontSize: 17, color: `${COLORS.white}B0`, lineHeight: 1.7, maxWidth: 540 }}>{t.sub}</p>
        </div>
      </section>

      <Section bg={COLORS.white}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
          {t.sections.map((s, i) => (
            <div key={i} style={{ background: COLORS.offWhite, borderRadius: 16, padding: 32, borderLeft: `4px solid ${i % 2 === 0 ? COLORS.teal : COLORS.purple}` }}>
              <h3 style={{ fontSize: 18, fontWeight: 600, color: COLORS.dark, marginBottom: 12 }}>{s.title}</h3>
              <p style={{ fontSize: 14, color: COLORS.midGray, lineHeight: 1.7 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <CTABanner lang={lang} setPage={setPage} />
    </div>
  );
}

// ─── ABOUT PAGE ─────────────────────────────────────────────────

function AboutPage({ lang, setPage }) {
  const t = T[lang].about;
  return (
    <div>
      <section style={{ background: `linear-gradient(165deg, ${COLORS.dark} 0%, ${COLORS.deepPurple}CC 100%)`, padding: "140px 0 80px" }}>
        <div style={{ maxWidth: 1140, margin: "0 auto", padding: "0 24px" }}>
          <Tag>{t.tag}</Tag>
          <h1 style={{ fontSize: "clamp(30px, 5vw, 48px)", fontWeight: 600, color: COLORS.white, lineHeight: 1.15, letterSpacing: "-0.02em", margin: "16px 0" }}>{t.title}</h1>
        </div>
      </section>
      <Section bg={COLORS.white}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <p style={{ fontSize: 16, color: COLORS.dark, lineHeight: 1.8, marginBottom: 16 }}>{t.p1}</p>
          <p style={{ fontSize: 16, color: COLORS.dark, lineHeight: 1.8, marginBottom: 16 }}>{t.p2}</p>
          <p style={{ fontSize: 16, color: COLORS.dark, lineHeight: 1.8, marginBottom: 32 }}>{t.p3}</p>
        </div>
      </Section>
      <Section bg={COLORS.offWhite}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24 }}>
          {t.values.map((v, i) => (
            <div key={i} style={{ background: COLORS.white, borderRadius: 16, padding: 32, borderTop: `3px solid ${i % 2 === 0 ? COLORS.teal : COLORS.purple}` }}>
              <h3 style={{ fontSize: 17, fontWeight: 600, color: COLORS.dark, marginBottom: 10 }}>{v.title}</h3>
              <p style={{ fontSize: 14, color: COLORS.midGray, lineHeight: 1.6 }}>{v.desc}</p>
            </div>
          ))}
        </div>
      </Section>
      <CTABanner lang={lang} setPage={setPage} />
    </div>
  );
}

// ─── FAQ PAGE ───────────────────────────────────────────────────

function FAQPage({ lang, setPage }) {
  const t = T[lang].faq;
  return (
    <div>
      <section style={{ background: `linear-gradient(165deg, ${COLORS.dark} 0%, ${COLORS.deepPurple}CC 100%)`, padding: "140px 0 80px" }}>
        <div style={{ maxWidth: 1140, margin: "0 auto", padding: "0 24px" }}>
          <Tag>{t.tag}</Tag>
          <h1 style={{ fontSize: "clamp(30px, 5vw, 48px)", fontWeight: 600, color: COLORS.white, lineHeight: 1.15 }}>{t.title}</h1>
        </div>
      </section>
      <Section bg={COLORS.white}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          {t.items.map((item, i) => (
            <FAQItem key={i} q={item.q} a={item.a} />
          ))}
        </div>
      </Section>
      <CTABanner lang={lang} setPage={setPage} />
    </div>
  );
}

// ─── CONTACT PAGE ───────────────────────────────────────────────

function ContactPage({ lang }) {
  const t = T[lang].contact;
  const [form, setForm] = useState({});
  return (
    <div>
      <section style={{ background: `linear-gradient(165deg, ${COLORS.dark} 0%, ${COLORS.deepPurple}CC 100%)`, padding: "140px 0 80px" }}>
        <div style={{ maxWidth: 1140, margin: "0 auto", padding: "0 24px" }}>
          <Tag>{t.tag}</Tag>
          <h1 style={{ fontSize: "clamp(30px, 5vw, 48px)", fontWeight: 600, color: COLORS.white, lineHeight: 1.15, margin: "16px 0" }}>{t.title}</h1>
          <p style={{ fontSize: 17, color: `${COLORS.white}B0`, maxWidth: 500 }}>{t.sub}</p>
        </div>
      </section>

      <Section bg={COLORS.white}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 48 }}>
          {/* Contact Methods */}
          <div>
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              {/* WhatsApp */}
              <div style={{ background: COLORS.offWhite, borderRadius: 16, padding: 28, border: `1px solid ${COLORS.lightGray}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.white }}><WhatsAppIcon /></div>
                  <h3 style={{ fontSize: 17, fontWeight: 600, color: COLORS.dark }}>{t.whatsapp_title}</h3>
                </div>
                <p style={{ fontSize: 14, color: COLORS.midGray, marginBottom: 16 }}>{t.whatsapp_desc}</p>
                <button onClick={() => window.open("https://wa.me/595000000000", "_blank")} style={{
                  display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 20px",
                  borderRadius: 8, border: "none", background: "#25D366", color: COLORS.white,
                  fontSize: 14, fontWeight: 600, cursor: "pointer",
                }}>{t.whatsapp_cta}</button>
              </div>

              {/* Booking */}
              <div style={{ background: COLORS.offWhite, borderRadius: 16, padding: 28, border: `1px solid ${COLORS.lightGray}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: COLORS.deepPurple, display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.white }}><CalendarIcon /></div>
                  <h3 style={{ fontSize: 17, fontWeight: 600, color: COLORS.dark }}>{t.booking_title}</h3>
                </div>
                <p style={{ fontSize: 14, color: COLORS.midGray, marginBottom: 16 }}>{t.booking_desc}</p>
                <BtnPrimary onClick={() => window.open("https://wa.me/595000000000", "_blank")} style={{ padding: "10px 20px", fontSize: 14 }}>{t.booking_cta}</BtnPrimary>
              </div>

              {/* Email */}
              <div style={{ background: COLORS.offWhite, borderRadius: 16, padding: 28, border: `1px solid ${COLORS.lightGray}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: COLORS.teal, display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.white }}><MailIcon /></div>
                  <h3 style={{ fontSize: 17, fontWeight: 600, color: COLORS.dark }}>{t.email_title}</h3>
                </div>
                <p style={{ fontSize: 14, color: COLORS.midGray, marginBottom: 8 }}>{t.email_desc}</p>
                <a href="mailto:info@connectup.com.py" style={{ fontSize: 15, fontWeight: 600, color: COLORS.deepPurple, textDecoration: "none" }}>info@connectup.com.py</a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div style={{ background: COLORS.offWhite, borderRadius: 20, padding: 36, border: `1px solid ${COLORS.lightGray}` }}>
            <h3 style={{ fontSize: 20, fontWeight: 600, color: COLORS.dark, marginBottom: 24 }}>{t.form_title}</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { key: "name", label: t.fields.name, type: "text" },
                { key: "email", label: t.fields.email, type: "email" },
                { key: "nationality", label: t.fields.nationality, type: "text" },
                { key: "residence", label: t.fields.residence, type: "text" },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: COLORS.dark, display: "block", marginBottom: 6 }}>{f.label}</label>
                  <input type={f.type} value={form[f.key] || ""} onChange={e => setForm({ ...form, [f.key]: e.target.value })} style={{
                    width: "100%", padding: "12px 14px", borderRadius: 8, border: `1px solid ${COLORS.lightGray}`,
                    fontSize: 14, outline: "none", background: COLORS.white, boxSizing: "border-box",
                    fontFamily: "Poppins, sans-serif",
                  }} />
                </div>
              ))}

              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: COLORS.dark, display: "block", marginBottom: 6 }}>{t.fields.interest}</label>
                <select value={form.interest || ""} onChange={e => setForm({ ...form, interest: e.target.value })} style={{
                  width: "100%", padding: "12px 14px", borderRadius: 8, border: `1px solid ${COLORS.lightGray}`,
                  fontSize: 14, outline: "none", background: COLORS.white, fontFamily: "Poppins, sans-serif",
                }}>
                  <option value="">—</option>
                  {t.fields.interests.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>

              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: COLORS.dark, display: "block", marginBottom: 6 }}>{t.fields.timeline}</label>
                <select value={form.timeline || ""} onChange={e => setForm({ ...form, timeline: e.target.value })} style={{
                  width: "100%", padding: "12px 14px", borderRadius: 8, border: `1px solid ${COLORS.lightGray}`,
                  fontSize: 14, outline: "none", background: COLORS.white, fontFamily: "Poppins, sans-serif",
                }}>
                  <option value="">—</option>
                  {t.fields.timelines.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>

              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: COLORS.dark, display: "block", marginBottom: 6 }}>{t.fields.message}</label>
                <textarea value={form.message || ""} onChange={e => setForm({ ...form, message: e.target.value })} rows={4} style={{
                  width: "100%", padding: "12px 14px", borderRadius: 8, border: `1px solid ${COLORS.lightGray}`,
                  fontSize: 14, outline: "none", background: COLORS.white, resize: "vertical",
                  fontFamily: "Poppins, sans-serif", boxSizing: "border-box",
                }} />
              </div>

              <BtnPrimary style={{ width: "100%", justifyContent: "center", padding: "14px 0" }}>{t.fields.submit}</BtnPrimary>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}

// ─── MAIN APP ───────────────────────────────────────────────────

export default function App() {
  const [lang, setLang] = useState("en");
  const [page, setPage] = useState("home");

  const navigate = useCallback((p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const renderPage = () => {
    switch (page) {
      case "home": return <HomePage lang={lang} setPage={navigate} />;
      case "landing": return <LandingPage lang={lang} setPage={navigate} />;
      case "svc_residency": return <ServicePage lang={lang} setPage={navigate} serviceKey="svc_residency" />;
      case "svc_tax": return <ServicePage lang={lang} setPage={navigate} serviceKey="svc_tax" />;
      case "svc_business": return <ServicePage lang={lang} setPage={navigate} serviceKey="svc_business" />;
      case "svc_relocation": return <ServicePage lang={lang} setPage={navigate} serviceKey="svc_relocation" />;
      case "about": return <AboutPage lang={lang} setPage={navigate} />;
      case "faq": return <FAQPage lang={lang} setPage={navigate} />;
      case "contact": return <ContactPage lang={lang} />;
      default: return <HomePage lang={lang} setPage={navigate} />;
    }
  };

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif", color: COLORS.dark, WebkitFontSmoothing: "antialiased" }}>
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap" rel="stylesheet" />
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: ${COLORS.white}; overflow-x: hidden; }
        ::selection { background: ${COLORS.purple}40; }
        input:focus, select:focus, textarea:focus { border-color: ${COLORS.purple} !important; box-shadow: 0 0 0 3px ${COLORS.purple}15; }
        button { font-family: 'Poppins', sans-serif; }
        @media (max-width: 900px) {
          section { padding: 48px 0 !important; }
        }
      `}</style>
      <Navbar lang={lang} setLang={setLang} page={page} setPage={navigate} />
      <main style={{ paddingBottom: 70 }}>
        {renderPage()}
        <Footer lang={lang} setPage={navigate} />
      </main>
      <StickyCTA lang={lang} setPage={navigate} />
    </div>
  );
}
