import { useMemo, useState } from "react";
import styles from "./MediaUploader.module.css";
import { Modal } from "../modal/Modal";

type PreviewFile = {
    file: File;
    url: string;
};

export function MediaUploader() {
    const [files, setFiles] = useState<PreviewFile[]>([]);
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const active = useMemo(() => {
        if (activeIndex === null) return null;
        return files[activeIndex] ?? null;
    }, [activeIndex, files]);

    const handleFiles = (fileList: FileList | null) => {
        if (!fileList) return;

        const newFiles = Array.from(fileList).map((file) => ({
            file,
            url: URL.createObjectURL(file),
        }));

        setFiles((prev) => [...prev, ...newFiles]);
    };

    const removeFile = (index: number) => {
        setFiles((prev) => {
            const updated = [...prev];
            const item = updated[index];
            if (item) URL.revokeObjectURL(item.url);

            updated.splice(index, 1);

            setActiveIndex((curr) => {
                if (curr === null) return null;
                if (curr === index) return null;
                if (curr > index) return curr - 1;
                return curr;
            });

            return updated;
        });
    };


    return (
        <div className={styles.wrapper}>
            <label className={styles.dropzone}>
                <div>📤 Arrastra imágenes aquí</div>
                <div style={{ fontSize: 12, opacity: 0.7 }}>o selecciona archivos</div>
                <input
                    type="file"
                    multiple
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={(e) => handleFiles(e.target.files)}
                />
            </label>

            {files.length > 0 ? (
                <>
                    <div className={styles.grid}>
                        {files.map((f, i) => (
                            <div
                                key={i}
                                className={styles.thumb}
                                onClick={() => setActiveIndex(i)}
                                title="Ver imagen"
                            >
                                <img src={f.url} alt="preview" />

                                <div
                                    className={styles.remove}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        removeFile(i);
                                    }}
                                    title="Eliminar"
                                >
                                    ✕
                                </div>
                            </div>
                        ))}

                        
                        <label className={`${styles.thumb} ${styles.addMore}`} title="Agregar más">
                            ＋
                            <input
                                type="file"
                                multiple
                                accept="image/*"
                                style={{ display: "none" }}
                                onChange={(e) => handleFiles(e.target.files)}
                            />
                        </label>
                    </div>

                    <div className={styles.videoBox}>🎥 Activar vista video 3D</div>

                    <Modal
                        open={activeIndex !== null}
                        title={active?.file?.name ?? "Imagen"}
                        onClose={() => setActiveIndex(null)}
                    >
                        {active ? (
                            <div
                                style={{
                                    width: "100%",
                                    height: "100%",
                                    display: "grid",
                                    placeItems: "center",
                                    background: "rgba(0,0,0,0.15)",
                                    borderRadius: 14,
                                    overflow: "hidden",
                                }}
                            >
                                <img
                                    src={active.url}
                                    alt={active.file.name}
                                    style={{
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "contain",
                                    }}
                                />
                            </div>
                        ) : null}
                    </Modal>
                </>
            ) : (
                <div className={styles.videoBox}>🎥 Activar vista video 3D</div>
            )}
        </div>
    );
}