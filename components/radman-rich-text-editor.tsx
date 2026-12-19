"use client";

import { CKEditor } from "@ckeditor/ckeditor5-react";
import {
  ClassicEditor, Essentials, Paragraph, Heading, Bold, Italic, Underline, Strikethrough,
  Link, List, TodoList, Alignment, Font, BlockQuote, Table, TableToolbar, Image,
  ImageToolbar, ImageCaption, ImageStyle, ImageResize, ImageUpload, MediaEmbed,
  HorizontalLine, Indent, IndentBlock, Undo, FindAndReplace, SelectAll,
  SpecialCharacters, SpecialCharactersEssentials, SourceEditing, GeneralHtmlSupport,
  Autoformat, PasteFromOffice,
} from "ckeditor5";
import "ckeditor5/ckeditor5.css";
import { uploadCmsMedia } from "@/lib/admin-api";

type Props={label:string;value:string;onChange:(value:string)=>void;minHeight?:number};

function UploadAdapterPlugin(editor:any){
  editor.plugins.get("FileRepository").createUploadAdapter=(loader:any)=>({
    upload:async()=>{
      const file=await loader.file;
      const response=await uploadCmsMedia(file,"image");
      const url=response.data?.url;
      if(!url) throw new Error("آدرس تصویر بارگذاری‌شده دریافت نشد.");
      return {default:url};
    },
    abort:()=>{},
  });
}

const editorConfig:any={
  licenseKey:"GPL",
  plugins:[
    Essentials,Paragraph,Heading,Bold,Italic,Underline,Strikethrough,Link,List,TodoList,
    Alignment,Font,BlockQuote,Table,TableToolbar,Image,ImageToolbar,ImageCaption,ImageStyle,
    ImageResize,ImageUpload,MediaEmbed,HorizontalLine,Indent,IndentBlock,Undo,
    FindAndReplace,SelectAll,SpecialCharacters,SpecialCharactersEssentials,SourceEditing,
    GeneralHtmlSupport,Autoformat,PasteFromOffice,UploadAdapterPlugin,
  ],
  toolbar:{
    items:[
      "undo","redo","|","sourceEditing","findAndReplace","|","heading","|",
      "fontSize","fontFamily","fontColor","fontBackgroundColor","|",
      "bold","italic","underline","strikethrough","|","alignment","|",
      "bulletedList","numberedList","todoList","outdent","indent","|",
      "link","uploadImage","insertTable","mediaEmbed","blockQuote","horizontalLine",
      "specialCharacters",
    ],
    shouldNotGroupWhenFull:true,
  },
  heading:{options:[
    {model:"paragraph",title:"پاراگراف",class:"ck-heading_paragraph"},
    {model:"heading1",view:"h1",title:"عنوان ۱",class:"ck-heading_heading1"},
    {model:"heading2",view:"h2",title:"عنوان ۲",class:"ck-heading_heading2"},
    {model:"heading3",view:"h3",title:"عنوان ۳",class:"ck-heading_heading3"},
    {model:"heading4",view:"h4",title:"عنوان ۴",class:"ck-heading_heading4"},
  ]},
  image:{toolbar:["imageTextAlternative","toggleImageCaption","imageStyle:inline","imageStyle:block","imageStyle:side","resizeImage"]},
  table:{contentToolbar:["tableColumn","tableRow","mergeTableCells"]},
  fontSize:{options:[9,11,13,15,17,19,22,26,30,36]},
  fontFamily:{options:["default","Tahoma","Arial","IRANSans","IRANYekan"]},
  alignment:{options:["right","center","left","justify"]},
  link:{addTargetToExternalLinks:true,defaultProtocol:"https://"},
  htmlSupport:{allow:[{name:/^(div|section|span|figure|figcaption|h[1-6]|p|a|ul|ol|li|table|thead|tbody|tr|th|td|img|blockquote|hr)$/,styles:true,attributes:true,classes:true}]},
  placeholder:"محتوای خود را اینجا بنویسید…",
};

export default function RadmanRichTextEditor({label,value,onChange,minHeight=300}:Props){
  return <section className="radman-rich-editor space-y-2">
    <div className="flex items-center justify-between gap-3"><label className="text-[11px] font-bold text-slate-600">{label}</label><span className="text-[9px] text-slate-400">ویرایشگر حرفه‌ای CKEditor 5</span></div>
    <CKEditor
      editor={ClassicEditor}
      config={editorConfig}
      data={value||""}
      onChange={(_,editor)=>onChange(editor.getData())}
      onReady={editor=>{editor.editing.view.change((writer:any)=>writer.setStyle("min-height",minHeight+"px",editor.editing.view.document.getRoot()));}}
    />
  </section>;
}
