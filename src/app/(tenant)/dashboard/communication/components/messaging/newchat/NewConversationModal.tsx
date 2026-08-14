"use client";

import { MessageSquarePlus } from "lucide-react";
import { useState } from "react";

import TextareaField from "@/components/shared/form/TextareaField";
import { ModalBody, ModalBodyContent } from "@/components/shared/modal/ModalBody";
import Modal from "@/components/shared/modal/Modal";
import ModalFooter from "@/components/shared/modal/ModalFooter";
import ModalHeader from "@/components/shared/modal/ModalHeader";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import type { Conversation, ConversationType } from "../../../data";
import { buildConversation, type NewConversationInput } from "../../../newConversationData";
import ConversationTypeStep from "./ConversationTypeStep";
import RecipientStep from "./RecipientStep";

const EMPTY_INPUT: NewConversationInput = {
  type: "Direct",
  staffIds: [],
  familyId: "",
  groupName: "",
  residence: "",
  firstMessage: "",
};

export interface NewConversationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (conversation: Conversation) => void;
}

export default function NewConversationModal({ open, onOpenChange, onCreate }: NewConversationModalProps) {
  const [wasOpen, setWasOpen] = useState(open);
  const [input, setInput] = useState<NewConversationInput>(EMPTY_INPUT);

  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setInput(EMPTY_INPUT);
  }

  const setType = (type: ConversationType) => setInput((prev) => ({ ...prev, type, staffIds: [], familyId: "" }));

  const isValid =
    input.type === "Direct"
      ? input.staffIds.length === 1
      : input.type === "Family"
        ? Boolean(input.familyId)
        : input.staffIds.length > 0 && input.groupName.trim().length > 0;

  const handleCreate = () => {
    const conversation = buildConversation(input);
    if (!conversation) return;
    onCreate(conversation);
    onOpenChange(false);
  };

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="md">
      <div className="flex min-h-0 flex-1 flex-col">
        <ModalHeader
          icon={<MessageSquarePlus />}
          iconClassName="bg-secondary text-white"
          title="New Conversation"
          description="Start a direct message, residence group chat, or family thread."
        />

        <ModalBody>
          <ModalBodyContent>
            <ConversationTypeStep value={input.type} onChange={setType} />

            <RecipientStep
              type={input.type}
              staffIds={input.staffIds}
              onStaffIdsChange={(staffIds) => setInput((prev) => ({ ...prev, staffIds }))}
              familyId={input.familyId}
              onFamilyIdChange={(familyId) => setInput((prev) => ({ ...prev, familyId }))}
              groupName={input.groupName}
              onGroupNameChange={(groupName) => setInput((prev) => ({ ...prev, groupName }))}
              residence={input.residence}
              onResidenceChange={(residence) => setInput((prev) => ({ ...prev, residence }))}
            />

            <TextareaField
              label="First Message (optional)"
              placeholder="Type a message to send right away, or leave blank to start an empty conversation..."
              value={input.firstMessage}
              onChange={(e) => setInput((prev) => ({ ...prev, firstMessage: e.target.value }))}
            />
          </ModalBodyContent>
        </ModalBody>

        <ModalFooter
          right={
            <>
              <DialogClose render={<Button type="button" variant="admin-outline" />}>Cancel</DialogClose>
              <Button type="button" variant="admin" disabled={!isValid} onClick={handleCreate}>
                <MessageSquarePlus size={15} />
                Start Conversation
              </Button>
            </>
          }
        />
      </div>
    </Modal>
  );
}
