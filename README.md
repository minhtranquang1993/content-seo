# AI Content Generator

Ứng dụng web tạo nội dung SEO chuyên nghiệp sử dụng AI (OpenAI, Claude, Gemini).

## Tính năng

- ✅ Crawl nội dung từ URLs
- ✅ Tìm kiếm URLs tự động dựa trên keyword
- ✅ Tạo ý tưởng (Idea) cho nội dung
- ✅ Tạo outline chi tiết
- ✅ Tạo nội dung hoàn chỉnh
- ✅ Tích hợp 3 AI providers: OpenAI, Claude, Gemini
- ✅ Hỗ trợ Perplexity AI cho tìm kiếm thông tin
- ✅ Theo dõi token usage và chi phí
- ✅ Hỗ trợ sub-prompt tùy chỉnh
- ✅ Tùy chỉnh target audience
- ✅ Nhiều content formats và writing styles

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **AI SDKs**:
  - OpenAI SDK
  - Anthropic SDK
  - Google Generative AI
  - Perplexity AI
- **Deployment**: Vercel

## Cài đặt

1. Clone repository:
```bash
git clone <repository-url>
cd content-seo
```

2. Cài đặt dependencies:
```bash
npm install
```

3. Tạo file `.env.local` từ `.env.example`:
```bash
cp .env.example .env.local
```

4. Điền API keys vào file `.env.local`:
```
OPENAI_API_KEY=your_openai_key
ANTHROPIC_API_KEY=your_claude_key
GOOGLE_AI_API_KEY=your_gemini_key
PERPLEXITY_API_KEY=your_perplexity_key
GOOGLE_SEARCH_API_KEY=your_google_search_key
GOOGLE_SEARCH_ENGINE_ID=your_search_engine_id
```

5. Chạy development server:
```bash
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000) trong trình duyệt.

## Deploy lên Vercel

1. Push code lên GitHub repository

2. Truy cập [Vercel Dashboard](https://vercel.com/dashboard)

3. Click "New Project" và import repository

4. Thêm Environment Variables:
   - `OPENAI_API_KEY`
   - `ANTHROPIC_API_KEY`
   - `GOOGLE_AI_API_KEY`
   - `PERPLEXITY_API_KEY`
   - `GOOGLE_SEARCH_API_KEY`
   - `GOOGLE_SEARCH_ENGINE_ID`

5. Click "Deploy"

## Cấu trúc thư mục

```
content-seo/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
├── lib/                   # Utilities
│   ├── ai-clients.ts     # AI integration
│   ├── crawler.ts        # Web crawler
│   ├── prompts.ts        # Prompt management
│   ├── store.ts          # Zustand store
│   └── types.ts          # TypeScript types
├── prompts/              # YAML prompt templates
├── .env.local           # Local environment variables
├── .env.example         # Example environment file
└── package.json         # Dependencies
```

## Hướng dẫn sử dụng

1. **Nhập thông tin cơ bản**: Keyword, language, content format, brand name, v.v.

2. **Crawl URLs** (tùy chọn):
   - Nhập URLs thủ công hoặc
   - Click "Search URL" để tự động tìm URLs dựa trên keyword
   - Click "Crawl" để lấy nội dung

3. **Tìm kiếm thông tin tham khảo** (tùy chọn):
   - Nhập search queries
   - Chọn Google hoặc Perplexity
   - Click "Search Info"

4. **Tạo nội dung**:
   - Click "Run Idea" để tạo ý tưởng
   - Click "Run Outline" để tạo outline
   - Click "Run Content" để tạo nội dung hoàn chỉnh

5. **Lưu nội dung**:
   - Click "Save TXT" để tải xuống

## Lưu ý quan trọng

⚠️ **API Keys**: Các API keys trong code mẫu chỉ để demo. Hãy thay đổi bằng keys của bạn trong production.

⚠️ **Vercel Timeout**: API routes có giới hạn timeout 60 giây trên Vercel Free tier. Nếu cần thời gian xử lý lâu hơn, hãy nâng cấp plan.

⚠️ **Rate Limits**: Chú ý đến rate limits của các AI providers để tránh bị chặn.

## License

MIT
