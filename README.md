# Vireo Estâncias — E-commerce + ERP (Angular 22)

Projeto da Atividade Portfólio 2: site de vitrine para hotéis/roteiros de viagem
("Vireo Estâncias", marca fictícia) com uma área de ERP separada para gestão do
negócio. Angular 22 standalone, zoneless, Angular Material 22 e SCSS responsivo.

## Rodando o projeto

Requer Node **22.12+** (ou 24+), por causa dos requisitos do Angular CLI 22.

```bash
npm install
npm start        # ng serve — http://localhost:4200
npm run build    # build de produção em dist/hotel-erp
```

## Estrutura

```
src/app/
├── core/                     # nada de UI aqui — modelos e serviços
│   ├── models/                (Place, Reservation, Sector...)
│   └── services/               PlacesService, ReservationService, ErpService
│                                (dados mockados; troque por chamadas HTTP quando
│                                 houver um back-end)
│
├── layout/
│   ├── client-shell/          navbar + footer do site do cliente,
│   │                          com botão "Painel administrativo" → /erp
│   └── erp-shell/              sidenav do ERP (Angular Material),
│                                com botão "Ver como cliente" → /
│
├── features/
│   ├── client/
│   │   ├── home/                Main Page: hero + carousel com os 3 destinos
│   │   └── place-detail/        página dedicada: datas, valores, endereço,
│   │                             cardápio, FAQ (accordion) e reserva com
│   │                             checagem de conflito de datas
│   └── erp/
│       ├── dashboard/           KPIs, ocupação e resumo por setor
│       └── sector/               página genérica reaproveitada pelas 5 rotas
│                                  de setor (/erp/setores/:slug): alimentos,
│                                  funcionários, operação, manutenção, marketing
│
└── shared/components/
    ├── carousel/               carousel genérico (scroll-snap + IntersectionObserver,
    │                            sem dependências externas)
    └── stamp-badge/             selo estilo "carimbo de passaporte" — elemento de
                                  assinatura visual usado nos cards de destino
```

## Decisões de design

- **Paleta**: verde-floresta (`--color-forest`), ocre (`--color-ochre`) e marfim
  (`--color-ivory`) no site do cliente — remete a estâncias/roteiros, sem cair no
  terracota clichê de IA. O ERP usa uma paleta mais neutra e "de escritório"
  (`--erp-*`), propositalmente menos decorada.
- **Tipografia**: Fraunces (serifada, para títulos) + Work Sans (texto) +
  IBM Plex Mono (números e dados — dá um ar de "livro-razão" ao ERP e aos preços).
- **Elemento de assinatura**: o selo circular tipo carimbo de passaporte
  (`app-stamp-badge`) nos cards de destino, e o "livro-razão" do dashboard do
  ERP (linhas com hairline, números tabulares).
- **Responsividade**: breakpoints centralizados em `src/styles/_mixins.scss`
  (`below()`/`above()`), menu do cliente vira gaveta em mobile, sidenav do ERP
  usa `BreakpointObserver` do CDK para alternar entre `side` e `over`.

## Dados fictícios

Os 3 destinos, preços, datas já reservadas e os números do ERP são todos
mockados em `core/services/*.service.ts` — troque por chamadas a uma API real
quando o back-end existir. A regra de "não permitir reservar em data já
agendada" já está implementada em `ReservationService.hasConflict()`.
