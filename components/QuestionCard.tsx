import React, { useState, useEffect } from 'react';
import { KnowledgeGap } from '../types';
import VoiceInput from './VoiceInput';
import { AlertTriangle, Lightbulb, CheckCircle2 } from 'lucide-react';

interface QuestionCardProps {
  gap: KnowledgeGap;
  initialAnswer: string;
  onAnswerChange: (text: string) => void;
  isSaving: boolean;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ gap, initialAnswer, onAnswerChange, isSaving }) => {
  const [localAnswer, setLocalAnswer] = useState(initialAnswer);
  const [isRecording, setIsRecording] = useState(false);

  // Update local state if prop changes (e.g., navigation)
  useEffect(() => {
    setLocalAnswer(initialAnswer);
  }, [initialAnswer]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setLocalAnswer(val);
    onAnswerChange(val);
  };

  const handleVoiceAppend = (text: string) => {
    const newValue = localAnswer + text;
    setLocalAnswer(newValue);
    onAnswerChange(newValue);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full">
      {/* Card Header - Gap Context */}
      <div className="bg-slate-50 p-6 border-b border-slate-100">
        <div className="flex items-start gap-3">
            <div className="bg-amber-100 p-2 rounded-lg text-amber-600 mt-1 shrink-0">
                <AlertTriangle size={20} />
            </div>
            <div>
                <h2 className="text-lg font-semibold text-slate-900">{gap.title}</h2>
                <p className="text-sm text-slate-600 mt-1">{gap.summary}</p>
            </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6 md:p-8 flex-1 flex flex-col gap-6">
        
        {/* Questions Section */}
        <div className="space-y-6">
            <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wide mb-2">Primary Question</label>
                <p className="text-xl font-medium text-slate-800 leading-snug">{gap.primaryQuestion}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-100">
                    <div className="flex items-center gap-2 mb-2 text-indigo-700 text-sm font-semibold">
                        <Lightbulb size={16} />
                        <span>Memory Trigger</span>
                    </div>
                    <p className="text-indigo-900 text-sm">{gap.memoryPrompt}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                     <div className="text-slate-500 text-xs font-bold uppercase mb-2">Follow Up</div>
                     <p className="text-slate-700 text-sm">{gap.followUpQuestion}</p>
                </div>
            </div>
        </div>

        {/* Input Area */}
        <div className="relative flex-1 min-h-[200px] flex flex-col">
             <label className="block text-xs font-bold text-slate-400 uppercase tracking-wide mb-2">Your Answer</label>
             <div className="relative flex-1">
                <textarea
                    className={`w-full h-full p-4 pr-12 bg-white border rounded-lg resize-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-slate-700 leading-relaxed
                    ${isRecording ? 'border-red-300 ring-2 ring-red-100' : 'border-slate-200'}`}
                    placeholder="Type your answer here, or use the microphone to speak..."
                    value={localAnswer}
                    onChange={handleChange}
                />
                <div className="absolute bottom-4 right-4">
                    <VoiceInput 
                        onTranscript={handleVoiceAppend} 
                        isRecording={isRecording} 
                        setIsRecording={setIsRecording} 
                    />
                </div>
             </div>
        </div>
        
        {/* Footer Status */}
        <div className="flex justify-end items-center h-6">
            {isSaving ? (
                <span className="text-xs text-slate-400 italic flex items-center gap-1">
                    Saving...
                </span>
            ) : (
                localAnswer.length > 5 && (
                    <span className="text-xs text-emerald-600 font-medium flex items-center gap-1">
                        <CheckCircle2 size={12} /> Saved
                    </span>
                )
            )}
        </div>

      </div>
    </div>
  );
};

export default QuestionCard;
