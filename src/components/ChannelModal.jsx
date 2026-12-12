import { useForm, hasLength } from "@mantine/form";
import { Modal, Button, Group, Text, TextInput } from "@mantine/core";
import { useTranslation } from "react-i18next";
import useAppNotifications from "../hooks/useAppNotifications.js";
import cleanText from "../profanity.js";

export default function ChannelModal({
  type,
  channel,
  channels,
  onSubmit,
  onClose,
}) {
  const { t } = useTranslation();
  const { showErrorNotification } = useAppNotifications();
  const isDelete = type === "delete";
  const validateChannelNameLength = hasLength(
    { min: 3, max: 20 },
    t("validation.length", { min: 3, max: 20 }),
  );

  function validateChannelName(value) {
    const name = cleanText(value.trim());
    const lengthError = validateChannelNameLength(name);
    if (lengthError) return lengthError;

    return channels.some(
      (item) => item.id !== channel?.id && cleanText(item.name) === name,
    )
      ? t("channels.errors.duplicate")
      : null;
  }

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      channelName: type === "rename" ? cleanText(channel?.name ?? "") : "",
    },
    validate: isDelete ? {} : { channelName: validateChannelName },
  });

  function handleClose() {
    if (!form.submitting) onClose();
  }

  async function handleSubmit({ channelName }) {
    if (form.submitting) return;

    try {
      await onSubmit(isDelete ? undefined : channelName.trim());
    } catch (error) {
      showErrorNotification(error, "channels.errors.actionFailed");
      form.setFieldError(
        "submit",
        t("channels.errors.actionFailed"),
      );
    }
  }

  if (type !== "create" && !channel) return null;

  return (
    <Modal
      opened
      centered
      title={t(`channels.modalTitles.${type}`)}
      size="35rem"
      padding="lg"
      radius="md"
      closeButtonProps={{ "aria-label": t("common.close"), disabled: form.submitting }}
      classNames={{ title: "channel-modal-title" }}
      onClose={handleClose}
    >
      <form onSubmit={form.onSubmit(handleSubmit)}>
        {isDelete ? (
          <Text size="lg">{t("channels.deleteConfirmation")}</Text>
        ) : (
          <TextInput
            label={t("channels.nameLabel")}
            size="md"
            autoComplete="off"
            disabled={form.submitting}
            data-autofocus
            key={form.key("channelName")}
            {...form.getInputProps("channelName")}
          />
        )}
        {form.errors.submit && (
          <Text c="red" role="alert" mt="sm">
            {form.errors.submit}
          </Text>
        )}
        <Group justify="flex-end" mt="lg">
          <Button
            type="button"
            variant="default"
            size="md"
            onClick={handleClose}
            disabled={form.submitting}
            data-autofocus={isDelete || undefined}
          >
            {t("common.cancel")}
          </Button>
          <Button
            type="submit"
            size="md"
            color={isDelete ? "red" : "blue"}
            loading={form.submitting}
          >
            {t(isDelete ? "common.delete" : "common.send")}
          </Button>
        </Group>
      </form>
    </Modal>
  );
}
