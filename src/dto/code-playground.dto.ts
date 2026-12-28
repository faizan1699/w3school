import type { CodeRunResultDto } from "@/dto/code.dto";

export interface CodePlaygroundPropsDto {
  title?: string;
  initialCode: string;
  expectedOutput?: string;
  language?: string;
}

export type CodePlaygroundViewMode = "code" | "preview";

export interface CodePlaygroundHeaderDto {
  title: string;
  languageLabel: string;
  isWebMarkup: boolean;
  viewMode: CodePlaygroundViewMode;
  copied: boolean;
  onViewModeChange: (mode: CodePlaygroundViewMode) => void;
  onCopy: () => void;
  onDownload: () => void;
  onReset: () => void;
}

export interface CodeEditorPanelDto {
  title: string;
  languageLabel: string;
  code: string;
  viewMode: CodePlaygroundViewMode;
  isWebMarkup: boolean;
  previewDocument: string;
  onCodeChange: (value: string) => void;
  onRun: () => void;
  onCheck: () => void;
}

export interface CodePlaygroundToolbarDto {
  isRunning: boolean;
  result: CodeRunResultDto | null;
  onRun: () => void;
  onCheck: () => void;
}

export interface CodeResultPanelDto {
  result: CodeRunResultDto;
  expectedOutput?: string;
}
