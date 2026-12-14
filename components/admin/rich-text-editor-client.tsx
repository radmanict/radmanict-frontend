"use client";

import { CKEditor } from "@ckeditor/ckeditor5-react";
import type { CSSProperties } from "react";
import { ImageUpload } from "ckeditor5";
import { uploadBlogImage } from "@/lib/admin-api";
import {
  Alignment,
  Autoformat,
  AutoImage,
  AutoLink,
  BlockQuote,
  Bold,
  Code,
  CodeBlock,
  Essentials,
  FindAndReplace,
  Font,
  Heading,
  Highlight,
  HorizontalLine,
  HtmlEmbed,
  Image,
  ImageCaption,
  ImageInsert,
  ImageResize,
  ImageStyle,
  ImageToolbar,
  Indent,
  IndentBlock,
  Italic,
  Link,
  List,
  ListProperties,
  MediaEmbed,
  Paragraph,
  PasteFromOffice,
  RemoveFormat,
  SelectAll,
  ShowBlocks,
  SourceEditing,
  SpecialCharacters,
  SpecialCharactersEssentials,
  Strikethrough,
  Subscript,
  Superscript,
  Table,
  TableCaption,
  TableCellProperties,
  TableProperties,
  TableToolbar,
  TodoList,
  Underline,
  Undo,
  WordCount,
  ClassicEditor,
} from "ckeditor5";

type BlogImageLoader = { file: Promise<File | null> };
type BlogEditorPluginHost = { plugins: { get: (name: string) => { createUploadAdapter: (loader: BlogImageLoader) => BlogImageUploadAdapter } } };

class BlogImageUploadAdapter {
  private loader: BlogImageLoader;
  private controller = new AbortController();
  constructor(loader: BlogImageLoader) { this.loader = loader; }
  async upload() {
    const file = await this.loader.file;
    if (!file) throw new Error("فایل تصویر انتخاب نشده است.");
    const result = await uploadBlogImage(file, this.controller.signal);
    return { default: result.data.url };
  }
  abort() { this.controller.abort(); }
}

function BlogUploadAdapterPlugin(editor: unknown) {
  const host = editor as BlogEditorPluginHost;
  const repository = host.plugins.get("FileRepository");
  repository.createUploadAdapter = (loader) => new BlogImageUploadAdapter(loader);
}

export default function RichTextEditorClient({
  value,
  onChange,
  minHeight = 420,
  placeholder = "متن خود را اینجا بنویسید…",
}: {
  value: string;
  onChange: (value: string) => void;
  minHeight?: number;
  placeholder?: string;
}) {
  return (
    <div className="radman-rich-editor" style={{ "--radman-editor-min-height": `${minHeight}px` } as CSSProperties}>
      <CKEditor
        editor={ClassicEditor}
        data={value || ""}
        config={{
          licenseKey: "GPL",
          language: { ui: "fa", content: "fa" },
          placeholder,
          plugins: [
            Essentials, Autoformat, AutoImage, AutoLink, Paragraph, Heading, ImageUpload, BlogUploadAdapterPlugin,
            Bold, Italic, Underline, Strikethrough, Subscript, Superscript,
            Code, CodeBlock, Font, Highlight, Alignment, Indent, IndentBlock,
            Link, List, ListProperties, TodoList, BlockQuote, HorizontalLine,
            FindAndReplace, RemoveFormat, SelectAll, ShowBlocks, SourceEditing,
            SpecialCharacters, SpecialCharactersEssentials, PasteFromOffice,
            Image, ImageCaption, ImageInsert, ImageResize, ImageStyle, ImageToolbar,
            MediaEmbed, HtmlEmbed, Table, TableCaption, TableCellProperties,
            TableProperties, TableToolbar, Undo, WordCount,
          ],
          toolbar: {
            items: [
              "undo", "redo", "|",
              "findAndReplace", "selectAll", "|",
              "heading", "|",
              "fontFamily", "fontSize", "fontColor", "fontBackgroundColor", "highlight", "|",
              "bold", "italic", "underline", "strikethrough", "subscript", "superscript", "code", "removeFormat", "|",
              "alignment", "outdent", "indent", "|",
              "bulletedList", "numberedList", "todoList", "|",
              "link", "insertImage", "mediaEmbed", "insertTable", "blockQuote", "horizontalLine", "specialCharacters", "|",
              "codeBlock", "htmlEmbed", "sourceEditing", "showBlocks",
            ],
            shouldNotGroupWhenFull: true,
          },
          heading: {
            options: [
              { model: "paragraph", title: "پاراگراف", class: "ck-heading_paragraph" },
              { model: "heading1", view: "h1", title: "تیتر ۱", class: "ck-heading_heading1" },
              { model: "heading2", view: "h2", title: "تیتر ۲", class: "ck-heading_heading2" },
              { model: "heading3", view: "h3", title: "تیتر ۳", class: "ck-heading_heading3" },
              { model: "heading4", view: "h4", title: "تیتر ۴", class: "ck-heading_heading4" },
              { model: "heading5", view: "h5", title: "تیتر ۵", class: "ck-heading_heading5" },
              { model: "heading6", view: "h6", title: "تیتر ۶", class: "ck-heading_heading6" },
            ],
          },
          fontSize: {
            options: [9, 10, 11, 12, 13, 14, "default", 16, 18, 20, 22, 24, 28, 32, 36, 48],
            supportAllValues: true,
          },
          fontFamily: { supportAllValues: true },
          fontColor: { columns: 8, documentColors: 16 },
          fontBackgroundColor: { columns: 8, documentColors: 16 },
          highlight: {
            options: [
              { model: "yellowMarker", class: "marker-yellow", title: "زرد", color: "var(--ck-highlight-marker-yellow)", type: "marker" },
              { model: "greenMarker", class: "marker-green", title: "سبز", color: "var(--ck-highlight-marker-green)", type: "marker" },
              { model: "pinkMarker", class: "marker-pink", title: "صورتی", color: "var(--ck-highlight-marker-pink)", type: "marker" },
              { model: "blueMarker", class: "marker-blue", title: "آبی", color: "var(--ck-highlight-marker-blue)", type: "marker" },
              { model: "redPen", class: "pen-red", title: "قلم قرمز", color: "var(--ck-highlight-pen-red)", type: "pen" },
              { model: "greenPen", class: "pen-green", title: "قلم سبز", color: "var(--ck-highlight-pen-green)", type: "pen" },
            ],
          },
          list: { properties: { styles: true, startIndex: true, reversed: true } },
          link: {
            decorators: {
              openInNewTab: {
                mode: "manual",
                label: "باز شدن در زبانه جدید",
                attributes: { target: "_blank", rel: "noopener noreferrer" },
              },
            },
          },
          image: {
            insert: { type: "auto" },
            resizeOptions: [
              { name: "resizeImage:original", value: null, label: "اندازه اصلی" },
              { name: "resizeImage:25", value: "25", label: "۲۵٪" },
              { name: "resizeImage:50", value: "50", label: "۵۰٪" },
              { name: "resizeImage:75", value: "75", label: "۷۵٪" },
            ],
            toolbar: [
              "imageTextAlternative", "toggleImageCaption", "|",
              "imageStyle:inline", "imageStyle:wrapText", "imageStyle:breakText", "|",
              "resizeImage",
            ],
          },
          table: {
            contentToolbar: [
              "tableColumn", "tableRow", "mergeTableCells",
              "tableProperties", "tableCellProperties",
            ],
          },
          mediaEmbed: { previewsInData: true },
          htmlEmbed: { showPreviews: true },
          wordCount: {
            onUpdate: (stats: { words: number; characters: number }) => {
              const node = document.querySelector(".radman-editor-word-count");
              if (node) node.textContent = `${stats.words} واژه · ${stats.characters} نویسه`;
            },
          },
        }}
        onChange={(_, editor) => onChange(editor.getData())}
      />
      <div className="radman-editor-word-count" aria-live="polite" />
    </div>
  );
}
