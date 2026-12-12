import filter from "leo-profanity";

filter.loadDictionary("en");
filter.add(filter.getDictionary("ru"));

export default function cleanText(text) {
  return filter.clean(text).replace(/[\p{L}\p{N}]+/gu, (word) => filter.clean(word));
}
