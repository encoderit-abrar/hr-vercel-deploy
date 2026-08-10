"use client";

import { cn } from "@/lib/utils";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
  Bold,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  Underline as UnderlineIcon,
} from "lucide-react";
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useState,
} from "react";

export interface RichTextEditorHandle {
  focus: () => void;
}

export interface RichTextEditorProps {
  /** Controlled HTML value */
  value?: string;
  /** Fires with the editor's HTML on every change */
  onChange?: (html: string) => void;
  placeholder?: string;
  editable?: boolean;
  minHeight?: string;
  className?: string;
  toolbarClassName?: string;
  contentClassName?: string;
  autoFocus?: boolean;
}

const EDITOR_CONTENT_CLASS =
  "min-h-[--rte-min-height] text-[14px] leading-[1.6] text-[#465364] dark:text-foreground focus:outline-none " +
  "[&_p]:m-0 [&_ul]:my-1 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:my-1 [&_ol]:list-decimal [&_ol]:pl-5 " +
  "[&_a]:text-link [&_a]:underline";

const RichTextEditor = forwardRef<RichTextEditorHandle, RichTextEditorProps>(
  function RichTextEditor(
    {
      value = "",
      onChange,
      placeholder = "Write something...",
      editable = true,
      minHeight = "80px",
      className,
      toolbarClassName,
      contentClassName,
      autoFocus = false,
    },
    ref,
  ) {
    const [isEmpty, setIsEmpty] = useState(true);

    const editor = useEditor({
      extensions: [StarterKit],
      content: value,
      editable,
      immediatelyRender: false,
      autofocus: autoFocus,
      editorProps: {
        attributes: {
          class: cn(EDITOR_CONTENT_CLASS, contentClassName),
          style: `--rte-min-height:${minHeight}`,
        },
      },
      onUpdate: ({ editor }) => {
        setIsEmpty(editor.isEmpty);
        onChange?.(editor.isEmpty ? "" : editor.getHTML());
      },
      onCreate: ({ editor }) => {
        setIsEmpty(editor.isEmpty);
      },
    });

    useEffect(() => {
      if (!editor) return;
      editor.setEditable(editable);
    }, [editor, editable]);

    useEffect(() => {
      if (!editor) return;
      if (value === editor.getHTML() || (value === "" && editor.isEmpty))
        return;
      editor.commands.setContent(value);
    }, [value, editor]);

    useImperativeHandle(
      ref,
      () => ({
        focus: () => editor?.chain().focus("end").run(),
      }),
      [editor],
    );

    if (!editor) return null;

    const toolbarButtons = [
      {
        icon: Bold,
        label: "Bold",
        onClick: () => editor.chain().focus().toggleBold().run(),
        active: editor.isActive("bold"),
      },
      {
        icon: Italic,
        label: "Italic",
        onClick: () => editor.chain().focus().toggleItalic().run(),
        active: editor.isActive("italic"),
      },
      {
        icon: UnderlineIcon,
        label: "Underline",
        onClick: () => editor.chain().focus().toggleUnderline().run(),
        active: editor.isActive("underline"),
      },
      {
        icon: List,
        label: "Bullet list",
        onClick: () => editor.chain().focus().toggleBulletList().run(),
        active: editor.isActive("bulletList"),
      },
      {
        icon: ListOrdered,
        label: "Numbered list",
        onClick: () => editor.chain().focus().toggleOrderedList().run(),
        active: editor.isActive("orderedList"),
      },
      {
        icon: LinkIcon,
        label: "Link",
        onClick: () => {
          const previousUrl = editor.getAttributes("link").href as
            | string
            | undefined;
          const url = window.prompt("URL", previousUrl ?? "");
          if (url === null) return;
          if (url === "") {
            editor.chain().focus().extendMarkRange("link").unsetLink().run();
            return;
          }
          editor
            .chain()
            .focus()
            .extendMarkRange("link")
            .setLink({ href: url })
            .run();
        },
        active: editor.isActive("link"),
      },
    ];

    return (
      <div
        className={cn(
          "flex flex-col overflow-hidden rounded-xl border border-[#E1E7EE] dark:border-border",
          className,
        )}
      >
        {editable && (
          <div
            className={cn(
              "flex items-center gap-1 border-b border-[#EAEEF3] dark:border-border bg-[#F7F9FB] dark:bg-muted px-3 py-2",
              toolbarClassName,
            )}
          >
            {toolbarButtons.map(({ icon: Icon, label, onClick, active }) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                title={label}
                onClick={onClick}
                className={cn(
                  "flex size-7 items-center justify-center rounded-[7px] text-[#5A6B80] dark:text-muted-foreground transition-colors hover:bg-card hover:text-primary-navy-dark",
                  active && "bg-card text-primary-navy-dark shadow-sm",
                )}
              >
                <Icon size={15} />
              </button>
            ))}
          </div>
        )}

        <div className="relative bg-card px-3.5 py-3">
          {isEmpty && (
            <span className="pointer-events-none absolute top-3 left-3.5 text-[14px] text-[#A9B4C0] dark:text-muted-foreground">
              {placeholder}
            </span>
          )}
          <EditorContent editor={editor} />
        </div>
      </div>
    );
  },
);

export default RichTextEditor;
