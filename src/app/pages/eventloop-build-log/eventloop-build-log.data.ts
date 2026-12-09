// Everything shipped in EventLoop, taken from the product's public
// "Novedades" (release notes) feed, July to December 2026. Images are the
// release-note covers from eventloop.ar. The "tech" line is how each feature
// is built, written for engineers and recruiters.

export type BuildArea =
  | 'tickets'
  | 'sites'
  | 'pos'
  | 'commerce'
  | 'billing'
  | 'growth'
  | 'ai'
  | 'platform';

export interface LocalizedText {
  en: string;
  es: string;
}

export interface BuildFeature {
  slug: string;
  area: BuildArea;
  month: string; // YYYY-MM, from the release note
  title: LocalizedText;
  summary: LocalizedText;
  tech: LocalizedText;
}

export const BUILD_AREAS: ReadonlyArray<{ id: BuildArea; label: LocalizedText }> = [
  { id: 'tickets', label: { en: 'Ticketing & checkout', es: 'Entradas y checkout' } },
  { id: 'pos', label: { en: 'POS, stock & desktop app', es: 'Caja, stock y app de escritorio' } },
  { id: 'commerce', label: { en: 'Online stores & shipping', es: 'Tiendas online y envíos' } },
  { id: 'billing', label: { en: 'E-invoicing (ARCA)', es: 'Facturación (ARCA)' } },
  { id: 'sites', label: { en: 'Event & producer sites', es: 'Sitios de eventos y productoras' } },
  { id: 'growth', label: { en: 'Loyalty & messaging', es: 'Fidelización y mensajes' } },
  { id: 'ai', label: { en: 'AI & MCP', es: 'IA y MCP' } },
  { id: 'platform', label: { en: 'Organizations & plans', es: 'Organizaciones y planes' } },
];

export const BUILD_FEATURES: ReadonlyArray<BuildFeature> = [
  // Ticketing & checkout
  {
    slug: 'plano-de-sala-y-mesas',
    area: 'tickets',
    month: '2026-11',
    title: { en: 'Venue map and numbered tables', es: 'Plano de sala y mesas numeradas' },
    summary: {
      en: 'Producers draw their venue with zones and tables; buyers pick their own table at checkout.',
      es: 'La productora dibuja su lugar con zonas y mesas; el comprador elige su mesa al comprar.',
    },
    tech: {
      en: 'A table reuses the seat-reservation model: one rule, shared by checkout and the public map, decides from the payment state whether a hold is still valid until it expires, so two buyers never get the same table.',
      es: 'La mesa reutiliza el modelo de reserva de butacas: una sola regla, compartida por el checkout y el plano público, decide según el estado del pago si la reserva sigue vigente hasta que vence, así nunca hay dos compradores en la misma mesa.',
    },
  },
  {
    slug: 'promos-por-pack-y-horario-de-ingreso',
    area: 'tickets',
    month: '2026-11',
    title: { en: 'Pack deals, 2x1 and entry cut-off', es: 'Promos por pack, 2x1 y horario de ingreso' },
    summary: {
      en: '2x1, 3x2 and multi-size packs in the same release, plus a cut-off time for each QR.',
      es: 'Promos 2x1, 3x2 y packs de distinto tamaño en la misma tanda, y hora límite de ingreso por QR.',
    },
    tech: {
      en: 'Promotion engine with per-pack pricing, entry limits and an entry window that is modeled separately from the sales window; the scanner enforces it at the door.',
      es: 'Motor de promociones con precio por pack, límite de usos y una ventana de ingreso separada de la ventana de venta; el escáner la valida en la puerta.',
    },
  },
  {
    slug: 'precio-final-en-checkout',
    area: 'tickets',
    month: '2026-10',
    title: { en: 'Clear final price at checkout', es: 'Precio final claro en el checkout' },
    summary: {
      en: 'Buyers see "ticket $X + service fee $Y" before paying.',
      es: 'El comprador ve «entrada $X + cargo por servicio $Y» antes de pagar.',
    },
    tech: {
      en: 'The fee is broken out in the order; when the buyer returns from Mercado Pago the backend verifies the payment right away instead of waiting for the webhook, and shows the ticket.',
      es: 'El cargo se desglosa en la orden; cuando el comprador vuelve de Mercado Pago el backend verifica el pago en ese momento, sin esperar al webhook, y le muestra la entrada.',
    },
  },
  {
    slug: 'eventos-postergados-y-cancelados',
    area: 'tickets',
    month: '2026-11',
    title: { en: 'Postponed and cancelled events', es: 'Eventos postergados y cancelados' },
    summary: {
      en: 'Move tickets to the new date and let every buyer decide whether to keep or refund.',
      es: 'Las entradas pasan a la nueva fecha y cada comprador decide si va o pide la devolución.',
    },
    tech: {
      en: 'Tickets stay valid for the new date; every live ticket holder gets an email, an in-app notice and an opt-in WhatsApp message with a refund link inside the refund window.',
      es: 'Las entradas siguen valiendo para la nueva fecha; cada titular recibe email, aviso en la app y WhatsApp (si lo aceptó) con el link de devolución dentro de la ventana.',
    },
  },
  {
    slug: 'categoria-del-evento-y-oradoras',
    area: 'tickets',
    month: '2026-11',
    title: { en: 'Event categories and speakers', es: 'Categoría del evento y oradoras' },
    summary: {
      en: 'Parties, talks, courses or meetups; each speaker gets a discount code and their own entry QR.',
      es: 'Fiesta, charla, curso o encuentro; cada oradora tiene su código de descuento y su QR de ingreso.',
    },
    tech: {
      en: 'Category drives discovery in Explore; speakers are a first-class model linked to promo codes for sales attribution and to their own access credentials.',
      es: 'La categoría alimenta Explorar; las oradoras son un modelo propio vinculado a códigos promocionales (para atribuir ventas) y a su propia credencial de acceso.',
    },
  },
  {
    slug: 'promociones-cupones',
    area: 'tickets',
    month: '2026-07',
    title: { en: 'Promotions and coupons', es: 'Promociones y cupones' },
    summary: {
      en: 'Early bird, partner and exclusive codes without touching base prices.',
      es: 'Early bird, partners y códigos exclusivos sin tocar los precios base.',
    },
    tech: {
      en: 'Discounts are rules applied at checkout time on top of base prices, so a campaign can be switched on and off without editing tickets.',
      es: 'Los descuentos son reglas que se aplican en el checkout sobre el precio base, así una campaña se prende y se apaga sin editar las entradas.',
    },
  },

  // POS, stock & desktop app
  {
    slug: 'app-escritorio-cajas',
    area: 'pos',
    month: '2026-09',
    title: { en: 'Desktop POS that works offline', es: 'App de caja que funciona sin internet' },
    summary: {
      en: 'Install EventLoop on the bar computer and keep selling when the internet drops.',
      es: 'Instalás EventLoop en la compu de la caja y seguís vendiendo aunque se corte internet.',
    },
    tech: {
      en: 'Electron app. Each sale gets a client-generated UUID stored locally; on reconnect it syncs to the Go API, where a unique index on that id makes the sync idempotent, so no sale is ever duplicated. Includes a print queue for receipt printers.',
      es: 'App en Electron. Cada venta lleva un UUID generado en el equipo y se guarda local; al volver la conexión se sincroniza con la API en Go, donde un índice único sobre ese id hace la sincronización idempotente: ninguna venta se duplica. Incluye cola de impresión para impresoras de tickets.',
    },
  },
  {
    slug: 'app-escritorio-mac-y-actualizacion',
    area: 'pos',
    month: '2026-11',
    title: { en: 'Signed Mac build and auto-updates', es: 'Versión para Mac y actualización automática' },
    summary: {
      en: 'The POS app now runs on Mac too and updates itself.',
      es: 'La app de caja ya está en Mac y se actualiza sola.',
    },
    tech: {
      en: 'electron-updater for silent updates; signed builds for Windows and macOS from one release pipeline.',
      es: 'electron-updater para actualizaciones silenciosas; builds firmados para Windows y macOS desde un mismo pipeline de release.',
    },
  },
  {
    slug: 'pos-stock',
    area: 'pos',
    month: '2026-07',
    title: { en: 'POS and stock control', es: 'POS y control de stock' },
    summary: {
      en: 'Sell at the door or bar with registers, products and stock aligned with the event.',
      es: 'Vendé en puerta o barra con cajas, productos y stock alineados al evento.',
    },
    tech: {
      en: 'Cash sessions per register, product catalog and stock movements; every sale writes its movement so the count always matches what was sold.',
      es: 'Sesiones de caja por caja, catálogo de productos y movimientos de stock; cada venta registra su movimiento, así el conteo coincide con lo vendido.',
    },
  },
  {
    slug: 'stock-compartido-barra-caja',
    area: 'pos',
    month: '2026-08',
    title: { en: 'One stock for bar, drinks and POS', es: 'Un solo stock para barra, consumiciones y caja' },
    summary: {
      en: 'Drinks included in a ticket and POS sales draw from the same inventory.',
      es: 'Las consumiciones incluidas en la entrada y las ventas de la caja salen del mismo inventario.',
    },
    tech: {
      en: 'A single inventory ledger shared by ticket redemptions and POS sales, so stock is real-time no matter the channel.',
      es: 'Un único libro de inventario compartido por canjes de entradas y ventas de caja: el stock es real en tiempo real, sin importar el canal.',
    },
  },
  {
    slug: 'clientes-y-comprobantes-pos',
    area: 'pos',
    month: '2026-09',
    title: { en: 'Customers, receipts and POS stats', es: 'Clientes, comprobantes y estadísticas en la caja' },
    summary: {
      en: 'Link each sale to a customer, hand out a receipt and see how each register performs.',
      es: 'Asociá cada venta a un cliente, entregá comprobante y mirá cómo rinde cada caja.',
    },
    tech: {
      en: 'Customer records shared across POS and online store; aggregated stats per register, seller and product.',
      es: 'Ficha de cliente compartida entre caja y tienda online; estadísticas agregadas por caja, vendedor y producto.',
    },
  },
  {
    slug: 'carga-masiva-inventario',
    area: 'pos',
    month: '2026-08',
    title: { en: 'Bulk inventory import', es: 'Carga masiva de inventario' },
    summary: {
      en: 'Upload a whole location’s stock at once from a spreadsheet.',
      es: 'Subí el stock de toda una sucursal de una vez desde una planilla.',
    },
    tech: {
      en: 'Preview first, then apply all rows or none, so no product is left half-updated.',
      es: 'Primero muestra una vista previa y después aplica todas las filas o ninguna, así ningún producto queda a medio actualizar.',
    },
  },
  {
    slug: 'proveedores-y-compras',
    area: 'pos',
    month: '2026-09',
    title: { en: 'Suppliers, purchases and price lists', es: 'Proveedores, compras y listas de precios' },
    summary: {
      en: 'Record purchases, import a supplier’s price list and move stock between locations.',
      es: 'Registrá compras, importá la lista de precios del proveedor y mové stock entre sucursales.',
    },
    tech: {
      en: 'A line parser reads spreadsheets and PDFs; when a PDF or photo is too messy, an LLM rebuilds the table with a strict JSON schema. The model never picks the cost column: the preview asks the user.',
      es: 'Un parser lee planillas y PDFs; cuando un PDF o una foto vienen muy desordenados, un LLM rearma la tabla con un JSON schema estricto. El modelo nunca elige la columna de costo: la vista previa se lo pregunta al usuario.',
    },
  },

  // Online stores & shipping
  {
    slug: 'tiendas-multirubro',
    area: 'commerce',
    month: '2026-09',
    title: { en: 'Online stores for any business', es: 'Tiendas online para cualquier rubro' },
    summary: {
      en: 'Physical products, bookings with slots, digital downloads and quotes with a deposit.',
      es: 'Productos, turnos y reservas, descargas digitales y presupuestos con seña.',
    },
    tech: {
      en: 'One product model with variants for goods, services with capacity, rentals and files; quotes support deposit + balance with a receipt per payment; stores can run on the merchant’s own domain.',
      es: 'Un mismo modelo de producto con variantes para bienes, servicios con cupo, alquileres y archivos; presupuestos con seña + saldo y comprobante por pago; la tienda puede usar el dominio propio del comercio.',
    },
  },
  {
    slug: 'mercado-libre',
    area: 'commerce',
    month: '2026-11',
    title: { en: 'Mercado Libre integration', es: 'Integración con Mercado Libre' },
    summary: {
      en: 'Publish products to Mercado Libre with the same stock as the store and the POS.',
      es: 'Publicá en Mercado Libre con el mismo stock de la tienda y la caja.',
    },
    tech: {
      en: 'OAuth with tokens encrypted at rest. Orders arrive by webhook plus a periodic pull as a safety net, matched to variants by SKU; a unique key on provider + order id means a repeated notification never creates a second order.',
      es: 'OAuth con tokens cifrados en reposo. Las órdenes llegan por webhook y por un pull periódico de respaldo, se emparejan con variantes por SKU, y una clave única por proveedor + id de orden hace que una notificación repetida nunca cree una segunda orden.',
    },
  },
  {
    slug: 'envios-oca-correo-argentino',
    area: 'commerce',
    month: '2026-11',
    title: { en: 'Shipping with OCA and Correo Argentino', es: 'Envíos con OCA y Correo Argentino' },
    summary: {
      en: 'Create the shipment, label and tracking from the order.',
      es: 'Generá el envío, la etiqueta y el seguimiento desde el pedido.',
    },
    tech: {
      en: 'Carrier integrations with each merchant’s own account; address validation before creating the shipment and tracking sent to the buyer.',
      es: 'Integraciones con cada correo usando la cuenta propia del comercio; validación de dirección antes de generar el envío y seguimiento al comprador.',
    },
  },
  {
    slug: 'repartidores-prueba-de-entrega',
    area: 'commerce',
    month: '2026-10',
    title: { en: 'Couriers and proof of delivery', es: 'Repartidores y prueba de entrega' },
    summary: {
      en: 'Add couriers to the team and record every delivery.',
      es: 'Sumá repartidores al equipo y que cada entrega quede registrada.',
    },
    tech: {
      en: 'A scoped Courier role that only sees its assigned orders; delivery proof updates the order for the whole team.',
      es: 'Un rol Repartidor con permisos acotados a sus pedidos; la prueba de entrega actualiza el pedido para todo el equipo.',
    },
  },
  {
    slug: 'ficha-del-cliente',
    area: 'commerce',
    month: '2026-11',
    title: { en: 'Customer profile', es: 'Ficha del cliente' },
    summary: {
      en: 'Open a customer from any order: purchases, payment methods and average ticket.',
      es: 'Desde el pedido abrís la ficha del cliente: compras, medios de pago y ticket promedio.',
    },
    tech: {
      en: 'Customer history aggregated across online orders and POS sales.',
      es: 'Historial del cliente agregado entre pedidos online y ventas de caja.',
    },
  },

  // E-invoicing
  {
    slug: 'facturacion-arca',
    area: 'billing',
    month: '2026-10',
    title: { en: 'Electronic invoicing with ARCA', es: 'Facturación electrónica ARCA' },
    summary: {
      en: 'Issue invoices and credit notes to Argentina’s tax agency from the POS.',
      es: 'Emití facturas y notas de crédito de ARCA desde la caja.',
    },
    tech: {
      en: 'Integration with ARCA’s web services (homologation and production), guided CUIT connection that imports points of sale, several fiscal accounts per business and delegated locations.',
      es: 'Integración con los web services de ARCA (homologación y producción), conexión guiada del CUIT que trae los puntos de venta, varias cuentas fiscales por comercio y sucursales delegadas.',
    },
  },
  {
    slug: 'facturacion-de-entradas',
    area: 'billing',
    month: '2026-11',
    title: { en: 'Invoicing for ticket sales', es: 'Facturación de entradas' },
    summary: {
      en: 'Producers invoice the tickets they sell through ARCA, without leaving EventLoop.',
      es: 'Las productoras facturan con ARCA las entradas que venden, sin salir de EventLoop.',
    },
    tech: {
      en: 'Approved purchases are queued and a background worker issues each invoice, so the checkout never waits on ARCA; refunded purchases get their credit note queued automatically.',
      es: 'Cada compra aprobada se encola y un worker emite la factura, así el checkout nunca espera a ARCA; las compras devueltas encolan su nota de crédito automáticamente.',
    },
  },

  // Event & producer sites
  {
    slug: 'landings-a-medida',
    area: 'sites',
    month: '2026-12',
    title: { en: 'Custom event landings', es: 'Landings a medida' },
    summary: {
      en: 'Fully custom designs, like La Posta’s editorial site, with EventLoop selling behind it.',
      es: 'Diseños a medida, como la landing editorial de La Posta, con la venta de EventLoop por detrás.',
    },
    tech: {
      en: 'Custom templates render on top of the same event, ticket and checkout APIs as the standard pages.',
      es: 'Las plantillas a medida se renderizan sobre las mismas APIs de evento, entradas y checkout que las páginas estándar.',
    },
  },
  {
    slug: 'plantilla-sitio-productora',
    area: 'sites',
    month: '2026-12',
    title: { en: '"Site" template for producers', es: 'Plantilla «Sitio» para productoras' },
    summary: {
      en: 'A full website: cover, press kit, brand plans, live radio and contact.',
      es: 'Una web completa: portada, presskit, planes para marcas, radio en vivo y contacto.',
    },
    tech: {
      en: 'Theme-driven template: content and sections come from the producer’s theme configuration, not hardcoded per client.',
      es: 'Plantilla guiada por el tema: el contenido y las secciones salen de la configuración del tema de la productora, no están hardcodeados por cliente.',
    },
  },
  {
    slug: 'landings',
    area: 'sites',
    month: '2026-07',
    title: { en: 'Landing pages that sell', es: 'Landings listas para vender' },
    summary: {
      en: 'Public pages for producers, artists and events that turn visits into tickets.',
      es: 'Páginas públicas para productoras, artistas y eventos que convierten visitas en entradas.',
    },
    tech: {
      en: 'Server-side rendered Angular pages with clean, shareable URLs.',
      es: 'Páginas Angular renderizadas en el servidor, con URLs limpias para compartir.',
    },
  },
  {
    slug: 'galeria-lo-que-fue',
    area: 'sites',
    month: '2026-12',
    title: { en: 'Event gallery: "Lo que fue"', es: 'Galería del evento: «Lo que fue»' },
    summary: {
      en: 'After the event, the gallery becomes a public page with the best photos and videos.',
      es: 'Después del evento, la galería se vuelve una página pública con las mejores fotos y videos.',
    },
    tech: {
      en: 'Photographers upload through a share link without creating an account; every file keeps its credit.',
      es: 'El fotógrafo sube con un link para compartir, sin crear cuenta; cada archivo conserva su crédito.',
    },
  },
  {
    slug: 'sin-marca-de-agua',
    area: 'sites',
    month: '2026-12',
    title: { en: 'No watermark on media', es: 'Fotos y videos sin marca de agua' },
    summary: {
      en: 'Flyers, photos and videos are published as uploaded, on every plan.',
      es: 'Flyers, fotos y videos se publican tal cual, en todos los planes.',
    },
    tech: {
      en: 'Removed the watermarking step from the media pipeline.',
      es: 'Se quitó el paso de marca de agua del pipeline de medios.',
    },
  },
  {
    slug: 'pagina-comercio-banner-gigante',
    area: 'sites',
    month: '2026-11',
    title: { en: 'Store page and store templates', es: 'Página del comercio y plantillas de tienda' },
    summary: {
      en: 'A full-screen brand cover and new templates for online stores.',
      es: 'Portada a pantalla completa con la marca y nuevas plantillas de tienda.',
    },
    tech: {
      en: 'Template system shared by store and producer pages, configured from the panel.',
      es: 'Sistema de plantillas compartido por tiendas y productoras, configurable desde el panel.',
    },
  },

  // Loyalty & messaging
  {
    slug: 'puntos-y-premios',
    area: 'growth',
    month: '2026-11',
    title: { en: 'Points and rewards', es: 'Puntos y premios' },
    summary: {
      en: 'Customers earn points at the POS and online and redeem them for rewards.',
      es: 'Los clientes suman puntos en la caja y la tienda y los canjean por premios.',
    },
    tech: {
      en: 'Loyalty program shared by POS and store: customer portal, redemptions with delivery, configurable expiry and WhatsApp notices.',
      es: 'Programa de fidelización compartido por caja y tienda: portal del cliente, canjes con envío, vencimiento configurable y avisos por WhatsApp.',
    },
  },
  {
    slug: 'comunidad-y-puntos-por-compra',
    area: 'growth',
    month: '2026-10',
    title: { en: 'Event community and purchase points', es: 'Comunidad del evento y puntos por compra' },
    summary: {
      en: 'Every purchase earns points and attendees join the event’s community.',
      es: 'Cada compra suma puntos y quienes asisten entran a la comunidad del evento.',
    },
    tech: {
      en: 'Attendance builds a reusable audience per event, used later to announce the next date.',
      es: 'La asistencia arma una audiencia reutilizable por evento, para avisar la próxima fecha.',
    },
  },
  {
    slug: 'promociones-en-invitaciones',
    area: 'growth',
    month: '2026-08',
    title: { en: 'Promo codes inside email invites', es: 'Códigos promocionales en invitaciones' },
    summary: {
      en: 'Invites arrive with the discount already applied, so buying is one click.',
      es: 'La invitación llega con el descuento aplicado: comprar es un clic.',
    },
    tech: {
      en: 'Invitation links carry the promo code and pre-apply it in the cart.',
      es: 'El link de la invitación lleva el código y lo aplica en el carrito.',
    },
  },
  {
    slug: 'resenas-de-eventos',
    area: 'growth',
    month: '2026-09',
    title: { en: 'Event reviews by email', es: 'Reseñas de eventos por email' },
    summary: {
      en: 'Attendees review the event from an email link, without logging in.',
      es: 'Los asistentes dejan su reseña desde el email, sin iniciar sesión.',
    },
    tech: {
      en: 'Personal invitation per ticket holder, review campaigns sent after the event.',
      es: 'Invitación personal por titular de entrada y campañas de reseñas después del evento.',
    },
  },
  {
    slug: 'mensajes-asistentes',
    area: 'growth',
    month: '2026-07',
    title: { en: 'Messages to attendees with history', es: 'Mensajes a asistentes con historial' },
    summary: {
      en: 'Message the audience from the event and keep a record of what was sent.',
      es: 'Escribí a tu audiencia desde el evento y quedá con registro de lo enviado.',
    },
    tech: {
      en: 'Messages are stored with their audience and timestamp, so the team sees what went out and when.',
      es: 'Cada mensaje se guarda con su audiencia y su fecha, así el equipo ve qué salió y cuándo.',
    },
  },

  // AI & MCP
  {
    slug: 'conectar-ia-claude-chatgpt',
    area: 'ai',
    month: '2026-11',
    title: { en: 'Connect EventLoop to Claude or ChatGPT', es: 'Conectá EventLoop con Claude o ChatGPT' },
    summary: {
      en: 'Ask about sales, stock and events from Claude or ChatGPT, even on mobile.',
      es: 'Consultá ventas, stock y eventos desde Claude o ChatGPT, incluso desde el celular.',
    },
    tech: {
      en: 'Remote MCP server in Go with its own OAuth 2.0 authorization server (RFC 8414 metadata, RFC 9728 protected-resource discovery). No tokens to copy; each grant is scoped to the user, organization and location, so the AI only sees what that user can see.',
      es: 'Servidor MCP remoto en Go con su propio servidor de autorización OAuth 2.0 (metadata RFC 8414, descubrimiento RFC 9728). Sin copiar tokens; cada permiso queda acotado a usuario, organización y sucursal, así la IA ve solo lo que ese usuario puede ver.',
    },
  },
  {
    slug: 'loopy-copiloto',
    area: 'ai',
    month: '2026-11',
    title: { en: 'Loopy, the in-app copilot', es: 'Loopy, el copiloto del panel' },
    summary: {
      en: 'Loopy loads products from a photo, helps set up events and answers panel questions.',
      es: 'Loopy carga productos desde una foto, ayuda a armar eventos y responde dudas del panel.',
    },
    tech: {
      en: 'LLM assistant with vision for product photos and tool calls into the same backend services; conversations are persisted so users can pick them up later.',
      es: 'Asistente con LLM y visión para fotos de productos, que llama a los mismos servicios del backend; las conversaciones se guardan para retomarlas.',
    },
  },

  // Organizations & plans
  {
    slug: 'sucursales-tienda-online',
    area: 'platform',
    month: '2026-08',
    title: { en: 'Locations and an organization store', es: 'Sucursales y tienda de la organización' },
    summary: {
      en: 'Several locations, each with its own stock, and an online store fed by that inventory.',
      es: 'Varias sucursales, cada una con su stock, y una tienda online que se alimenta de ese inventario.',
    },
    tech: {
      en: 'Multi-location inventory: a sale on any channel updates stock everywhere; transfers between locations keep their history.',
      es: 'Inventario multi-sucursal: una venta en cualquier canal actualiza el stock en todos; las transferencias entre sucursales quedan con historial.',
    },
  },
  {
    slug: 'plan-dos-sucursales-y-packs-qr',
    area: 'platform',
    month: '2026-11',
    title: { en: 'Two-location plan and QR packs', es: 'Plan Dos Sucursales y packs de QR' },
    summary: {
      en: 'A plan for businesses with two stores, and simpler prepaid QR packs for tickets.',
      es: 'Un plan para comercios con dos locales y una compra de packs de QR más simple.',
    },
    tech: {
      en: 'Subscription plans and prepaid QR packs; the purchase calculates the right pack size and accepts bank transfer with reconciliation.',
      es: 'Planes de suscripción y packs de QR prepagos; la compra calcula el pack justo y acepta transferencia con conciliación.',
    },
  },
  {
    slug: 'eliminar-organizacion',
    area: 'platform',
    month: '2026-12',
    title: { en: 'Safe organization deletion', es: 'Eliminar una organización' },
    summary: {
      en: 'Owners can delete an unused organization by typing its name.',
      es: 'El dueño puede eliminar una organización sin uso escribiendo su nombre.',
    },
    tech: {
      en: 'Guarded delete: blocked while there are upcoming events or undelivered orders, to protect buyers.',
      es: 'Borrado protegido: no se permite mientras haya eventos por venir o pedidos sin entregar, para cuidar a los compradores.',
    },
  },
];
