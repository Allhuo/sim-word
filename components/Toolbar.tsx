'use client';

import { useState } from 'react';

type MenuType = 'file' | 'edit' | 'view' | 'insert' | 'format' | 'tools' | null;

export default function Toolbar() {
  const [openMenu, setOpenMenu] = useState<MenuType>(null);

  const menus = {
    file: ['新建', '打开', '保存', '另存为', '---', '打印', '---', '退出'],
    edit: ['撤销', '重做', '---', '剪切', '复制', '粘贴', '---', '查找', '替换'],
    view: ['普通视图', '页面视图', '大纲视图', '---', '显示标尺', '显示网格线', '---', '缩放'],
    insert: ['图片', '表格', '图表', '---', '页眉页脚', '页码', '---', '符号'],
    format: ['字体', '段落', '样式', '---', '项目符号', '编号', '---', '边框和底纹'],
    tools: ['拼写检查', '字数统计', '---', '选项', '自定义'],
  };

  return (
    <div className="bg-white border-b border-gray-200">
      {/* 菜单栏 */}
      <div className="flex items-center px-3 py-1 text-sm border-b border-gray-100 relative">
        <div className="flex gap-1">
          {Object.entries({
            file: '文件',
            edit: '编辑',
            view: '视图',
            insert: '插入',
            format: '格式',
            tools: '工具',
          }).map(([key, label]) => (
            <div key={key} className="relative">
              <button
                className={`hover:bg-gray-100 px-3 py-1 rounded ${
                  openMenu === key ? 'bg-gray-100' : ''
                }`}
                onClick={() => setOpenMenu(openMenu === key ? null : key as MenuType)}
              >
                {label}
              </button>

              {/* 下拉菜单 */}
              {openMenu === key && (
                <>
                  {/* 遮罩层 */}
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setOpenMenu(null)}
                  />

                  {/* 菜单内容 */}
                  <div className="absolute left-0 top-full mt-0 bg-white border border-gray-200 shadow-lg rounded-md py-1 min-w-[160px] z-20">
                    {menus[key as keyof typeof menus].map((item, index) => (
                      item === '---' ? (
                        <div key={index} className="border-t border-gray-200 my-1" />
                      ) : (
                        <button
                          key={index}
                          className="w-full text-left px-4 py-1.5 hover:bg-blue-50 hover:text-blue-700 text-gray-700 text-sm"
                          onClick={() => setOpenMenu(null)}
                        >
                          {item}
                        </button>
                      )
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 工具栏 */}
      <div className="flex items-center px-3 py-2 gap-1 flex-wrap">
        {/* 字体选择 */}
        <select className="border border-gray-300 rounded px-2 py-1 text-sm bg-white hover:bg-gray-50">
          <option>宋体</option>
          <option>微软雅黑</option>
          <option>黑体</option>
          <option>楷体</option>
        </select>

        {/* 字号 */}
        <select className="border border-gray-300 rounded px-2 py-1 text-sm w-16 bg-white hover:bg-gray-50" defaultValue="16">
          <option>12</option>
          <option>14</option>
          <option>16</option>
          <option>18</option>
          <option>20</option>
          <option>24</option>
        </select>

        <div className="w-px h-6 bg-gray-300 mx-1"></div>

        {/* 文本格式 */}
        <button className="p-1.5 hover:bg-gray-100 rounded" title="加粗">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 4h8a4 4 0 014 4 4 4 0 01-4 4H6z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 12h9a4 4 0 014 4 4 4 0 01-4 4H6z" />
          </svg>
        </button>
        <button className="p-1.5 hover:bg-gray-100 rounded" title="斜体">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <line x1="19" y1="4" x2="10" y2="4" strokeWidth={2} strokeLinecap="round" />
            <line x1="14" y1="20" x2="5" y2="20" strokeWidth={2} strokeLinecap="round" />
            <line x1="15" y1="4" x2="9" y2="20" strokeWidth={2} strokeLinecap="round" />
          </svg>
        </button>
        <button className="p-1.5 hover:bg-gray-100 rounded" title="下划线">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 3v10a5 5 0 0010 0V3" />
            <line x1="5" y1="21" x2="19" y2="21" strokeWidth={2} strokeLinecap="round" />
          </svg>
        </button>

        <div className="w-px h-6 bg-gray-300 mx-1"></div>

        {/* 对齐 */}
        <button className="p-1.5 hover:bg-gray-100 rounded" title="左对齐">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <line x1="3" y1="6" x2="21" y2="6" strokeWidth={2} strokeLinecap="round" />
            <line x1="3" y1="12" x2="15" y2="12" strokeWidth={2} strokeLinecap="round" />
            <line x1="3" y1="18" x2="18" y2="18" strokeWidth={2} strokeLinecap="round" />
          </svg>
        </button>
        <button className="p-1.5 hover:bg-gray-100 rounded" title="居中">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <line x1="3" y1="6" x2="21" y2="6" strokeWidth={2} strokeLinecap="round" />
            <line x1="6" y1="12" x2="18" y2="12" strokeWidth={2} strokeLinecap="round" />
            <line x1="3" y1="18" x2="21" y2="18" strokeWidth={2} strokeLinecap="round" />
          </svg>
        </button>
        <button className="p-1.5 hover:bg-gray-100 rounded" title="右对齐">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <line x1="3" y1="6" x2="21" y2="6" strokeWidth={2} strokeLinecap="round" />
            <line x1="9" y1="12" x2="21" y2="12" strokeWidth={2} strokeLinecap="round" />
            <line x1="6" y1="18" x2="21" y2="18" strokeWidth={2} strokeLinecap="round" />
          </svg>
        </button>

        <div className="w-px h-6 bg-gray-300 mx-1"></div>

        {/* 列表 */}
        <button className="p-1.5 hover:bg-gray-100 rounded" title="项目符号">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <circle cx="6" cy="7" r="1.5" fill="currentColor" />
            <circle cx="6" cy="12" r="1.5" fill="currentColor" />
            <circle cx="6" cy="17" r="1.5" fill="currentColor" />
            <line x1="10" y1="7" x2="21" y2="7" strokeWidth={2} strokeLinecap="round" />
            <line x1="10" y1="12" x2="21" y2="12" strokeWidth={2} strokeLinecap="round" />
            <line x1="10" y1="17" x2="21" y2="17" strokeWidth={2} strokeLinecap="round" />
          </svg>
        </button>
        <button className="p-1.5 hover:bg-gray-100 rounded" title="编号">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <text x="4" y="9" fontSize="10" fill="currentColor">1</text>
            <text x="4" y="14" fontSize="10" fill="currentColor">2</text>
            <text x="4" y="19" fontSize="10" fill="currentColor">3</text>
            <line x1="10" y1="7" x2="21" y2="7" strokeWidth={2} strokeLinecap="round" />
            <line x1="10" y1="12" x2="21" y2="12" strokeWidth={2} strokeLinecap="round" />
            <line x1="10" y1="17" x2="21" y2="17" strokeWidth={2} strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
