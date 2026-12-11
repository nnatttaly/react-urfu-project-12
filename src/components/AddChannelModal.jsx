import { useForm, hasLength } from "@mantine/form";
import { Modal, Button, Group, TextInput } from "@mantine/core";

const validateChannelNameLength = hasLength(
  { min: 3, max: 20 },
  "От 3 до 20 символов",
);

export default function AddChannelModal({ channels, onCreateChannel, onClose }) {
  function validateChannelName(value) {
    const name = value.trim();
    const lengthError = validateChannelNameLength(name);
    if (lengthError) return lengthError;

    return channels.some((channel) => channel.name === name)
      ? "Канал с таким именем уже существует"
      : null;
  }

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      channelName: "",
    },
    validate: {
      channelName: validateChannelName,
    },
  });

  function handleClose() {
    if (!form.submitting) onClose();
  }

  async function handleSubmit({ channelName }) {
    if (form.submitting) return;

    try {
      await onCreateChannel(channelName.trim());
    } catch {
      form.setFieldError(
        "channelName",
        "Не удалось создать канал. Попробуйте ещё раз.",
      );
    }
  }

  return (
    <Modal
      opened
      centered
      title="Добавить канал"
      size="35rem"
      padding="lg"
      radius="md"
      closeButtonProps={{ "aria-label": "Закрыть", disabled: form.submitting }}
      classNames={{ title: "channel-modal-title" }}
      onClose={handleClose}
    >
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <TextInput
          label="Имя канала"
          size="md"
          autoComplete="off"
          disabled={form.submitting}
          data-autofocus
          key={form.key("channelName")}
          {...form.getInputProps("channelName")}
        />
        <Group justify="flex-end" mt="lg">
          <Button
            type="button"
            variant="default"
            size="md"
            onClick={handleClose}
            disabled={form.submitting}
          >
            Отменить
          </Button>
          <Button type="submit" size="md" loading={form.submitting}>
            Отправить
          </Button>
        </Group>
      </form>
    </Modal>
  );
}
