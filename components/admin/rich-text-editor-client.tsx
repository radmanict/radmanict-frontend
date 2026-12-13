"use client";

import { CKEditor } from "@ckeditor/ckeditor5-react";
import type { CSSProperties } from "react";
import {
  Alignment,
  BlockQuote,
  Bold,
  Essentials,
  Heading,
  Italic,
  Image,
  ImageToolbar,
  ImageCaption,
  ImageStyle,
  Link,
  List,
  Paragraph,
  Table,
  TableToolbar,
  Underline,
  Undo,
  ClassicEditor,
} from "ckeditor5";


export default function RichTextEditorClient({
  value,
  onChange,
  minHeight = 320,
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
          plugins: [Essentials, Paragraph, Bold, Italic, Underline, Link, List, Heading, BlockQuote, Table, TableToolbar, Alignment, Image, ImageToolbar, ImageCaption, ImageStyle, Undo],
          toolbar: [
            "undo", "redo", "|", "heading", "|", "bold", "italic", "underline",
            "|", "link", "bulletedList", "numberedList", "|", "alignment",
            "|", "insertTable", "imageTextAlternative", "toggleImageCaption", "imageStyle:inline", "imageStyle:block", "blockQuote",
          ],
          heading: {
            options: [
              { model: "paragraph", title: "پاراگراف", class: "ck-heading_paragraph" },
              { model: "heading2", view: "h2", title: "تیتر ۲", class: "ck-heading_heading2" },
              { model: "heading3", view: "h3", title: "تیتر ۳", class: "ck-heading_heading3" },
              { model: "heading4", view: "h4", title: "تیتر ۴", class: "ck-heading_heading4" },
            ],
          },
          table: { contentToolbar: ["tableColumn", "tableRow", "mergeTableCells"] },
          image: { toolbar: ["imageTextAlternative", "toggleImageCaption", "imageStyle:inline", "imageStyle:block"] },
        }}
        onChange={(_, editor) => onChange(editor.getData())}
      />
    </div>
  );
}
