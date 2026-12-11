import { useForm, hasLength } from "@mantine/form";
import { Modal, Button, Group, Text, TextInput } from "@mantine/core";

const modalTitles = {
  create: "Добавить канал",
  rename: "Переименовать канал",
  delete: "Удалить канал",
};

const validateChannelNameLength = hasLength(
  { min: 3, max: 20 },
  "От 3 до 20 символов",
);

export default function ChannelModal({
  type,
  channel,
  channels,
  onSubmit,
  onClose,
}) {
  const isDelete = type === "delete";

  function validateChannelName(value) {
    const name = value.trim();
    const lengthError = validateChannelNameLength(name);
    if (lengthError) return lengthError;

    return channels.some((item) => item.id !== channel?.id && item.name === name)
      ? "Канал с таким именем уже существует"
      : null;
  }

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      channelName: type === "rename" ? channel?.name ?? "" : "",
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
    } catch {
      form.setFieldError(
        "submit",
        "Не удалось выполнить действие. Попробуйте ещё раз.",
      );
    }
  }

  if (type !== "create" && !channel) return null;

  return (
    <Modal
      opened
      centered
      title={modalTitles[type]}
      size="35rem"
      padding="lg"
      radius="md"
      closeButtonProps={{ "aria-label": "Закрыть", disabled: form.submitting }}
      classNames={{ title: "channel-modal-title" }}
      onClose={handleClose}
    >
      <form onSubmit={form.onSubmit(handleSubmit)}>
        {isDelete ? (
          <Text size="lg">Уверены?</Text>
        ) : (
          <TextInput
            label="Имя канала"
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
            Отменить
          </Button>
          <Button
            type="submit"
            size="md"
            color={isDelete ? "red" : "blue"}
            loading={form.submitting}
          >
            {isDelete ? "Удалить" : "Отправить"}
          </Button>
        </Group>
      </form>
    </Modal>
  );
}
