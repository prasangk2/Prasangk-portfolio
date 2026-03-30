import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LiveDemosGrid from './LiveDemosGrid';
import AgenticRAGChat from './AgenticRAGChat';
import MultiAgentOrchestrationDemo from './MultiAgentOrchestrationDemo';

const LiveAISections = () => {
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [isMultiAgentOpen, setIsMultiAgentOpen] = useState(false);

    return (
        <div id="live-ai-interactive">
            <LiveDemosGrid 
                onOpenChat={() => setIsChatOpen(true)}
                onOpenMultiAgent={() => setIsMultiAgentOpen(true)}
            />

            <AnimatePresence>
                {isChatOpen && (
                    <AgenticRAGChat onClose={() => setIsChatOpen(false)} />
                )}
                
                {isMultiAgentOpen && (
                    <MultiAgentOrchestrationDemo onClose={() => setIsMultiAgentOpen(false)} />
                )}
            </AnimatePresence>
        </div>
    );
};

export default LiveAISections;
