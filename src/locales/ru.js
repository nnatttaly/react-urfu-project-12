export default {
  translation: {
    app: {
      name: "Hexlet Chat",
      logout: "Выйти",
    },
    monitoring: {
      testError: "Проверить отправку ошибки",
    },
    common: {
      cancel: "Отменить",
      send: "Отправить",
      delete: "Удалить",
      close: "Закрыть",
    },
    auth: {
      username: "Имя пользователя",
      password: "Пароль",
      confirmPassword: "Подтвердите пароль",
      togglePasswordVisibility: "Показать или скрыть пароль",
    },
    validation: {
      usernameRequired: "Введите ник",
      passwordRequired: "Введите пароль",
      confirmPasswordRequired: "Подтвердите пароль",
      length: "От {{min}} до {{max}} символов",
      minLength: "Не менее {{min}} символов",
      passwordsMatch: "Пароли должны совпадать",
    },
    login: {
      title: "Войти",
      username: "Ваш ник",
      submit: "Войти",
      signupPrompt: "Нет аккаунта? <signupLink>Регистрация</signupLink>",
      errors: {
        invalidCredentials: "Неверные имя пользователя или пароль",
        network: "Не удалось войти. Проверьте соединение и попробуйте ещё раз",
      },
    },
    signup: {
      title: "Регистрация",
      submit: "Зарегистрироваться",
      errors: {
        userExists: "Такой пользователь уже существует",
        network: "Не удалось зарегистрироваться. Попробуйте ещё раз.",
      },
    },
    chat: {
      label: "Чат",
      noChannels: "Нет каналов",
      loading: "Загрузка чата…",
      messagesCount_one: "{{count}} сообщение",
      messagesCount_few: "{{count}} сообщения",
      messagesCount_many: "{{count}} сообщений",
      messagesCount_other: "{{count}} сообщения",
      newMessage: "Новое сообщение",
      messagePlaceholder: "Введите сообщение…",
      sendMessage: "Отправить сообщение",
      errors: {
        load: "Не удалось загрузить чат",
        send: "Не удалось отправить сообщение. Попробуйте ещё раз.",
      },
    },
    channels: {
      title: "Каналы",
      name: "# {{name}}",
      nameLabel: "Имя канала",
      add: "Добавить канал",
      actions: "Действия канала {{name}}",
      rename: "Переименовать",
      deleteConfirmation: "Уверены?",
      modalTitles: {
        create: "Добавить канал",
        rename: "Переименовать канал",
        delete: "Удалить канал",
      },
      errors: {
        duplicate: "Канал с таким именем уже существует",
        actionFailed: "Не удалось выполнить действие. Попробуйте ещё раз.",
      },
    },
    notFound: {
      title: "Страница не найдена",
      description: "Но вы можете перейти <homeLink>на главную страницу</homeLink>",
    },
    notifications: {
      channelCreated: "Канал создан",
      channelRenamed: "Канал переименован",
      channelDeleted: "Канал удалён",
      loadError: "Не удалось загрузить данные. Попробуйте ещё раз.",
      networkError: "Ошибка соединения. Проверьте подключение к сети.",
    },
  },
};
