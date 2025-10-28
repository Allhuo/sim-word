/**
 * RIME 输入法引擎类型定义
 */

export interface RimeCandidate {
  text: string;
  comment?: string;
}

export interface RimeContext {
  composition: {
    length: number;
    cursor_pos: number;
    sel_start: number;
    sel_end: number;
    preedit: string;
  };
  menu: {
    page_size: number;
    page_no: number;
    is_last_page: boolean;
    highlighted_candidate_index: number;
    num_candidates: number;
    candidates: RimeCandidate[];
    select_keys: string;
  };
  commit_text_preview: string;
}

export interface RimeStatus {
  schema_id: string;
  schema_name: string;
  is_disabled: boolean;
  is_composing: boolean;
  is_ascii_mode: boolean;
  is_full_shape: boolean;
  is_simplified: boolean;
  is_traditional: boolean;
  is_ascii_punct: boolean;
}

export interface RimeCommit {
  text: string;
}

// My RIME 特定格式的类型定义
export interface MyRimeCandidate {
  text: string;
}

export interface MyRimeProcessResult {
  head: string;
  body: string;           // 拼音（preedit）
  tail: string;
  state: number;          // 输入状态
  page: number;           // 当前页码
  isLastPage: boolean;    // 是否最后一页
  highlighted: number;    // 高亮的候选词索引
  candidates: MyRimeCandidate[];  // 候选词列表
  committed?: string;     // 上屏文本（如果有的话）
}

// 标准 librime 格式
export interface StandardLibrimeResult {
  accepted: boolean;
  context?: RimeContext;
  commit?: RimeCommit;
  status?: RimeStatus;
}

// 支持两种格式的联合类型
export type RimeProcessResult = StandardLibrimeResult | MyRimeProcessResult;

export type RimeWorkerMessage =
  | { type: 'init'; data?: any }
  | { type: 'processKey'; key: string }
  | { type: 'selectCandidate'; index: number }
  | { type: 'setSchema'; schemaId: string }
  | { type: 'clearComposition' }
  | { type: 'getStatus' };

export type RimeWorkerResponse =
  | { type: 'initSuccess' }
  | { type: 'initError'; error: string }
  | { type: 'processKeyResult'; result: RimeProcessResult }
  | { type: 'statusResult'; status: RimeStatus }
  | { type: 'error'; error: string };
