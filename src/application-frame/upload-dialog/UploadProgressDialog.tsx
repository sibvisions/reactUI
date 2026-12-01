/* Copyright 2023 SIB Visions GmbH
 *
 * Licensed under the Apache License, Version 2.0 (the "License"); you may not
 * use this file except in compliance with the License. You may obtain a copy of
 * the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS, WITHOUT
 * WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the
 * License for the specific language governing permissions and limitations under
 * the License.
 */

import React, { FC, useContext, useEffect, useState } from "react";
import { Dialog } from "primereact/dialog";
import { ProgressBar } from "primereact/progressbar";
import { Button } from "primereact/button";
import { appContext } from "../../main/contexts/AppProvider";
import { translation } from "../../main/util/other-util/Translation";
import { UploadProgressState } from "../../main/server/BaseServer";

const INITIAL_STATE: UploadProgressState = {
    active: false,
    fileId: "",
    fileName: "",
    percent: 0,
    abort: () => {},
};

const UploadProgressDialog: FC = () => {
    const context = useContext(appContext);
    const [progressState, setProgressState] = useState<UploadProgressState>(INITIAL_STATE);

    useEffect(() => {
        const unsubscribe = (context.subscriptions as any).subscribeToUploadProgress?.(
            (nextState: UploadProgressState) => {
                setProgressState(nextState);
            }
        );

        return () => {
            if (typeof unsubscribe === "function") {
                unsubscribe();
            }
        };
    }, [context.subscriptions]);

    return (
        <Dialog
            className="upload-progress-popup"
            header={translation.get(progressState.title || "Upload")}
            visible={progressState.active}
            modal
            blockScroll
            closable={false}
            closeOnEscape={false}
            baseZIndex={1020}
            style={{ width: "26rem", maxWidth: "90vw" }}
            onHide={() => {}}
            footer={
                <Button
                    label={translation.get("Cancel") || "Cancel"}
                    icon="pi pi-times"
                    severity="secondary"
                    onClick={() => progressState.abort()}
                />
            }
        >
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                <span style={{ wordBreak: "break-word" }}>{progressState.fileName}</span>
                <ProgressBar value={progressState.percent} />
            </div>
        </Dialog>
    );
};

export default UploadProgressDialog;