export function convertSnaps<T>(snaps) {
  return <T[]>snaps.docs.map((doc) => {
    return {
      id: doc.id,
      ...(<any>doc.data()),
    } as T;
  });
}
