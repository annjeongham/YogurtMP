import React, { useState } from 'react';
import { Milkdown, MilkdownProvider, useEditor } from '@milkdown/react';
import { Editor, rootCtx, defaultValueCtx } from '@milkdown/core';
import { commonmark } from '@milkdown/preset-commonmark';
import { gfm } from '@milkdown/preset-gfm';
import { listener, listenerCtx } from '@milkdown/plugin-listener';
import { history } from '@milkdown/plugin-history';

// =====================================================================
// 🥛 Milkdown Editor Component
// Milkdown 코어와 플러그인(Commonmark, GFM, History, Listener)을 조립합니다.
// =====================================================================
const MilkdownEditor = ({ content, onChange }: { content: string, onChange: (val: string) => void }) => {
  useEditor((root) =>
    Editor.make()
      .config((ctx) => {
        // 에디터 루트 DOM 및 초기값 설정
        ctx.set(rootCtx, root);
        ctx.set(defaultValueCtx, content);

        // 텍스트가 변경될 때마다 상위 컴포넌트로 마크다운 전달
        ctx.get(listenerCtx).markdownUpdated((ctx, markdown) => {
          onChange(markdown);
        });
      })
      .use(commonmark) // 기본 마크다운 문법 (H1~H6, Bold, Italic 등)
      .use(gfm)        // Github Flavored Markdown (체크박스, 테이블 등 지원)
      .use(history)    // 실행 취소/다시 실행 지원 (Ctrl+Z)
      .use(listener)   // 이벤트 리스너 플러그인
    , []);

  return <Milkdown />;
};

const DEFAULT_MARKDOWN = `# Milkdown 라이브 에디터 🥛

이제 **Milkdown**을 사용하여 더욱 강력하고 부드러운 WYSIWYG 마크다운 편집을 지원합니다.
마크다운 문법(예: \`# \`, \`**굵게**\`)을 입력하는 순간 실시간으로 렌더링됩니다!

## 기능 테스트
* 아무 곳이나 클릭해서 글을 써보세요.
* \`인라인 코드\`나 ~~취소선~~도 완벽하게 지원합니다.
* [x] GFM Task List (체크박스) 완벽 지원
* [ ] 자체 테마(Yogurt Theme) CSS 매핑 적용

> "Milkdown은 플러그인 기반의 훌륭하고 가벼운 에디터입니다."

\`\`\`javascript
// 코드 블록도 작성 즉시 렌더링됩니다!
function liveEdit() {
  console.log("요거트 테마가 적용된 Milkdown!");
}
\`\`\`

[Google 링크 테스트](https://google.com)
`;

// =====================================================================
// 🎨 메인 애플리케이션 컴포넌트
// =====================================================================
export default function YogurtMilkdownParser() {
  const [markdown, setMarkdown] = useState(DEFAULT_MARKDOWN);

  return (
    <div className="w-full h-screen bg-[#FCFBF9] flex flex-col items-center pt-10 pb-16 font-sans text-[#5C544B]">

      {/* 상단 헤더 */}
      <div className="w-full max-w-3xl mb-6 px-4 text-center">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Yogurt Milkdown Editor</h1>
        <p className="text-[15px] text-gray-500 mt-2">강력한 플러그인 기반 WYSIWYG 마크다운 파서</p>
      </div>

      {/* 에디터 컨테이너 */}
      <div className="w-full max-w-3xl flex-1 bg-white rounded-[1.5rem] border-[2.5px] border-[#EAE4DA] shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden flex flex-col relative">
        <div className="flex-1 overflow-y-auto custom-scrollbar editor-container">
          <MilkdownProvider>
            <MilkdownEditor content={DEFAULT_MARKDOWN} onChange={setMarkdown} />
          </MilkdownProvider>
        </div>
      </div>

      {/* 커스텀 테마 스타일링 (ProseMirror 내부 클래스 오버라이딩) */}
      <style>{`
        /* 스크롤바 커스텀 */
        .custom-scrollbar::-webkit-scrollbar { width: 8px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #EAE4DA; border-radius: 10px; border: 2px solid white; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #D5CFC6; }

        /* =======================================================
           🥛 Milkdown (ProseMirror) 요거트 테마 CSS
           ======================================================= */
        .milkdown {
          width: 100%;
          height: 100%;
        }

        .ProseMirror {
          outline: none !important;
          padding: 3rem 4rem;
          min-height: 100%;
          color: #5C544B;
          font-size: 16px;
          line-height: 1.75;
          word-break: break-word;
        }

        /* 플레이스홀더 */
        .ProseMirror p.is-empty::before {
          color: #D8D2C9;
          content: attr(data-placeholder);
          float: left;
          height: 0;
          pointer-events: none;
        }

        /* 제목 (Headings) */
        .ProseMirror h1 { font-size: 2.25rem; font-weight: 800; margin-top: 2rem; margin-bottom: 1rem; color: #111827; border-bottom: 3px solid #F0EBE1; padding-bottom: 0.5rem; line-height: 1.3; }
        .ProseMirror h2 { font-size: 1.75rem; font-weight: 700; margin-top: 1.75rem; margin-bottom: 0.75rem; color: #1f2937; line-height: 1.4; }
        .ProseMirror h3 { font-size: 1.375rem; font-weight: 700; margin-top: 1.5rem; margin-bottom: 0.5rem; color: #374151; }
        
        .ProseMirror p { margin-top: 0.5rem; margin-bottom: 0.5rem; }

        /* 인용구 (Blockquote) */
        .ProseMirror blockquote { 
          border-left: 4px solid #BCE3FF; 
          padding-left: 1.25rem; 
          margin-top: 1rem; 
          margin-bottom: 1rem; 
          color: #6B7280; 
          background-color: #F8FBFF; 
          font-style: italic; 
          border-radius: 0 0.75rem 0.75rem 0; 
          padding-top: 0.5rem; 
          padding-bottom: 0.5rem; 
        }

        /* 리스트 (Lists) */
        .ProseMirror ul, .ProseMirror ol { padding-left: 1.5rem; margin-top: 0.5rem; margin-bottom: 0.5rem; }
        .ProseMirror ul { list-style-type: disc; }
        .ProseMirror ul::marker { color: #A8A296; }
        .ProseMirror ol { list-style-type: decimal; font-weight: 500; color: #8A8175; }
        .ProseMirror li { margin-bottom: 0.25rem; }
        .ProseMirror li p { margin: 0; display: inline; }

        /* 인라인 코드 (Inline Code) */
        .ProseMirror code { 
          background-color: #F0EBE1; 
          color: #8A4A5B; 
          padding: 0.15rem 0.4rem; 
          border-radius: 0.375rem; 
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace; 
          font-size: 0.85em; 
        }

        /* 코드 블록 (Code Block) */
        .ProseMirror pre { 
          background-color: #2D2A26; 
          color: #E0D7C6; 
          padding: 1.25rem; 
          border-radius: 1rem; 
          overflow-x: auto; 
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace; 
          font-size: 0.9rem; 
          line-height: 1.6; 
          margin-top: 1rem; 
          margin-bottom: 1rem; 
          box-shadow: inset 0 2px 10px rgba(0, 0, 0, 0.2); 
        }
        .ProseMirror pre code { background-color: transparent; color: inherit; padding: 0; border-radius: 0; }

        /* 강조 구문 */
        .ProseMirror strong { font-weight: 700; color: #111827; }
        .ProseMirror em { font-style: italic; color: #4B5563; }
        .ProseMirror del { color: #9CA3AF; text-decoration-thickness: 1.5px; }

        /* 링크 */
        .ProseMirror a { color: #5AB2FF; text-decoration: none; font-weight: 500; transition: color 0.2s ease; }
        .ProseMirror a:hover { color: #3170C4; text-decoration: underline; text-underline-offset: 4px; }

        /* 태스크 리스트 (GFM Checkbox) */
        .ProseMirror ul[data-type="taskList"] { list-style-type: none; padding-left: 0.5rem; }
        .ProseMirror li[data-type="taskListItem"] { display: flex; align-items: flex-start; gap: 0.75rem; margin-bottom: 0.5rem; }
        .ProseMirror li[data-type="taskListItem"] > label { margin-top: 0.25rem; }
        .ProseMirror li[data-type="taskListItem"] > label > input[type="checkbox"] { 
          width: 1.1rem; height: 1.1rem; 
          border-radius: 4px; border: 2px solid #D8D2C9; 
          accent-color: #5AB2FF; cursor: pointer;
        }
        .ProseMirror li[data-type="taskListItem"][data-checked="true"] > div > p { 
          text-decoration: line-through; color: #9CA3AF; 
        }
      `}</style>
    </div>
  );
}