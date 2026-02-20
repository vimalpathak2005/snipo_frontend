// src/components/ui/RichTextEditor.jsx
import React, { useRef } from 'react';
import {
  Bold, Italic, Underline, List, ListOrdered,
  AlignLeft, AlignCenter, AlignRight, Link,
  Image, Code, Quote, Heading1, Heading2
} from 'lucide-react';

const RichTextEditor = ({ value, onChange, placeholder, className }) => {
  const editorRef = useRef(null);

  const execCommand = (command, value = null) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
    if (onChange) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const handleInput = () => {
    if (onChange) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const handleImageUpload = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = async (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const formData = new FormData();
      formData.append('file', file);
      const now = new Date();
      const pad = n => n.toString().padStart(2, '0');
      const yyyy = now.getFullYear();
      const mm = pad(now.getMonth() + 1);
      const dd = pad(now.getDate());
      const filepath = `blog/content/${yyyy}/${mm}/${dd}`;
      formData.append('filepath', filepath);
      formData.append('filename', file.name);

      try {
        const response = await fetch('https://docservice.lhkmedia.io/api/upload', {
          method: 'POST',
          headers: {
            'X-API-Key': 'LhkM3d1a_S3cur3_AP1_K3y_2025_Pr0duct10n_x7Y9'
          },
          body: formData
        });

        const data = await response.json();
        if (data.success) {
          execCommand('insertImage', data.data.url);
        }
      } catch (error) {
        console.error('Image upload error:', error);
      }
    };
    input.click();
  };

  const ToolbarButton = ({ command, value, icon: Icon, title }) => (
    <button
      type="button"
      onMouseDown={(e) => {
        e.preventDefault();
        execCommand(command, value);
      }}
      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
      title={title}
    >
      <Icon className="w-4 h-4" />
    </button>
  );

  return (
    <div className={`border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-purple-500 ${className || ''}`}>
      <div className="flex flex-wrap items-center gap-1 p-2 bg-gray-50 border-b border-gray-200">
        <ToolbarButton command="bold" icon={Bold} title="Bold" />
        <ToolbarButton command="italic" icon={Italic} title="Italic" />
        <ToolbarButton command="underline" icon={Underline} title="Underline" />
        <div className="w-px h-6 bg-gray-300 mx-1" />
        <ToolbarButton command="formatBlock" value="h1" icon={Heading1} title="Heading 1" />
        <ToolbarButton command="formatBlock" value="h2" icon={Heading2} title="Heading 2" />
        <div className="w-px h-6 bg-gray-300 mx-1" />
        <ToolbarButton command="justifyLeft" icon={AlignLeft} title="Align Left" />
        <ToolbarButton command="justifyCenter" icon={AlignCenter} title="Center" />
        <ToolbarButton command="justifyRight" icon={AlignRight} title="Align Right" />
        <div className="w-px h-6 bg-gray-300 mx-1" />
        <ToolbarButton command="insertUnorderedList" icon={List} title="Bullet List" />
        <ToolbarButton command="insertOrderedList" icon={ListOrdered} title="Numbered List" />
        <div className="w-px h-6 bg-gray-300 mx-1" />
        <ToolbarButton command="createLink" value="https://" icon={Link} title="Insert Link" />
        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault();
            handleImageUpload();
          }}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          title="Insert Image"
        >
          <Image className="w-4 h-4" />
        </button>
        <ToolbarButton command="formatBlock" value="blockquote" icon={Quote} title="Quote" />
        <ToolbarButton command="formatBlock" value="pre" icon={Code} title="Code Block" />
      </div>

      <div
        ref={editorRef}
        contentEditable
        dangerouslySetInnerHTML={{ __html: value }}
        onInput={handleInput}
        className="p-4 min-h-[300px] max-h-[500px] overflow-y-auto focus:outline-none prose prose-sm max-w-none"
        placeholder={placeholder}
      />
    </div>
  );
};

export default RichTextEditor;