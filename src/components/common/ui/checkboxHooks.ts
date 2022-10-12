import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { ICommonsStore } from "../store/commonStore";
import { rdxTotalSetUi, rdxSetUi } from "./uiStore";
import { useChangeValid, useChangeValue, useValid } from "./useValid";
import {
  addInit,
  getInit,
  getRemove,
  removeEnd,
  resetInit,
  resetRemove,
  useSelectorEq,
} from "./utils";
import {  IUIaction, IValid, UiType } from "./_interfaces";

export const useCheckBox = (
  id: string, //name
  key: string, // id
  valid?: IValid<boolean | undefined>, //value
  init?: boolean,
  change?: (value?: boolean) => void
) => {
  const { checkValue, validP } = useSelectorEq((state: ICommonsStore) => ({
    checkValue: state.ui.checkBox[id],
    validP: state.ui.validP,
  }));
  const dispatch = useDispatch();
  const changeValid = useChangeValid();
  const changeValueValid = useChangeValue(id + "_" + key);
  useEffect(() => {
    addInit(
      {
        type: UiType.CHECK_BOX,
        key: id,
        value: { key: key, value: init !== undefined ? init : false },
      },
      () => {
        dispatch(rdxTotalSetUi(getInit()));
        resetInit();
      }
    );
    return () => {
      removeEnd({ type: UiType.CHECK_BOX, key: id, value: key }, () => {
        dispatch(rdxTotalRemoveUi(getRemove()));
        resetRemove();
      });
    };
  }, []);
  const checkBoxValid = useValid(id + "_" + key, valid, (data?: boolean) => {
    if (checkValue) {
      const action: IUIaction[] = [];
      if (key !== "isAll") {
        const keyAr = Object.keys(checkValue).filter(
          (ikey) => ikey !== "isAll" && ikey !== key
        );
        const cFalse = keyAr.filter((ikey) => !checkValue[ikey]);
        action.push({
          type: UiType.CHECK_BOX,
          key: id,
          value: { key: key, value: data! },
        });
        if (
          cFalse.length === 0 &&
          Object.keys(checkValue).indexOf("isAll") !== -1
        ) {
          action.push({
            type: UiType.CHECK_BOX,
            key: id,
            value: { key: "isAll", value: data! },
          });
        }
      } else {
        Object.keys(checkValue).forEach((ikey) => {
          action.push({
            type: UiType.CHECK_BOX,
            key: id,
            value: { key: ikey, value: data! },
          });
          if (ikey !== "isAll") {
            const vkey = id + "_" + ikey;
            if (validP[vkey]) {
              action.push(changeValid(vkey, validP[vkey], data!));
            }
          }
        });
      }
      dispatch(rdxTotalSetUi(action));
    }
  });
  const changeValue = (value?: boolean) => {
    checkBoxValid.changeValue(value!);
    if (change) {
      change(value);
    }
  };
  return { checkValue: checkValue ? checkValue[key] : false, changeValue };
};

export const useSetCheckbox = (id: string, key: string) => {
  const dispatch = useDispatch();
  const { changeValue } = useChangeValue(id + "_" + key, (value?: boolean) => {
    dispatch(
      rdxSetUi({
        type: UiType.CHECK_BOX,
        key: id,
        value: { key: key, value: value! },
      })
    );
  });

  return { changeValue };
};

export const useCheckboxObjValue = (id: string) => {
  const { checkboxObjValue } = useSelectorEq((state: ICommonsStore) => ({
    checkboxObjValue: state.ui.checkBox[id] ? state.ui.checkBox[id] : null,
  }));

  return { checkboxObjValue };
};

export const useCheckboxValue = (id: string, key: string) => {
  const { checkboxValue } = useSelectorEq((state: ICommonsStore) => ({
    checkboxValue: state.ui.checkBox[id] ? state.ui.checkBox[id][key] : false,
  }));

  return { checkboxValue };
};
function rdxTotalRemoveUi(arg0: import("./_interfaces").IUIaction[]): any {
  throw new Error("Function not implemented.");
}
