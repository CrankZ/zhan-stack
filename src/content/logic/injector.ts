import type { ContentScriptContext } from 'wxt/utils/content-script-context';

/**
 * 处理将 UI 容器注入 GitHub 侧边栏或页眉的逻辑。
 */
const ROOT_ID = 'github-tech-stack-root';

/**
 * 检查当前页面是否为仓库根目录。
 */
export function isRepoRoot(): boolean {
  const pathParts = window.location.pathname.split('/').filter((part) => part !== '');
  const hasRepoMeta = Boolean(
    document.querySelector(
      'meta[name="octolytics-dimension-repository_nwo"], meta[name="octolytics-dimension-repository_id"]',
    ),
  );

  return (
    window.location.hostname === 'github.com' &&
    pathParts.length === 2 &&
    hasRepoMeta
  );
}

/**
 * 等待文档加载就绪。
 * @param ctx WXT 的内容脚本上下文
 */
export async function waitForReady(ctx: ContentScriptContext): Promise<void> {
  const ready = () => document.readyState === 'complete' || document.readyState === 'interactive';
  if (!ready()) {
    await new Promise<void>((resolve) => {
      ctx.addEventListener(document, 'DOMContentLoaded', () => resolve());
    });
  }
}

/**
 * 将容器注入 GitHub UI。
 * @returns 创建的容器元素，如果注入失败或已存在则返回 null。
 */
export function injectContainer(): HTMLElement | null {
  if (document.getElementById(ROOT_ID)) return null;

  const container = document.createElement('div');
  container.id = ROOT_ID;

  const aboutGrid = document.querySelector('.Layout-sidebar .BorderGrid') || 
                    document.querySelector('.repository-content .BorderGrid') ||
                    document.querySelector('.BorderGrid');

  if (aboutGrid) {
    const gridRow = document.createElement('div');
    gridRow.classList.add('BorderGrid-row');
    const gridCell = document.createElement('div');
    gridCell.classList.add('BorderGrid-cell');
    gridCell.appendChild(container);
    gridRow.appendChild(gridCell);

    const firstRow = aboutGrid.querySelector('.BorderGrid-row');
    if (firstRow) {
      aboutGrid.insertBefore(gridRow, firstRow);
    } else {
      aboutGrid.appendChild(gridRow);
    }
    return container;
  }

  return null;
}
