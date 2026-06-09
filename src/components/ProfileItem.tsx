import React, { useState, useEffect } from "react";
import { Check } from "lucide-react";

const ProfileItem = ({
  icon,
  title,
  value,
  buttonText,
  action,
  goTo,
  fieldKey,
  onSave,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  buttonText?: string;
  action?: () => void;
  goTo?: () => void;
  fieldKey?: string;
  onSave?: (fieldKey: string, newValue: string) => void;
}) => {
  const [editInputs, setEditInputs] = useState(false);
  const [inputValue, setInputValue] = useState(value);

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  const handleSave = () => {
    if (!fieldKey || !onSave) return;
    onSave(fieldKey, inputValue);
    setEditInputs(false);
  };

  return (
    <div className="flex items-start space-x-4">
      <div className="flex-shrink-0">{icon}</div>
      <div className="flex-1">
        <h3 className="text-sm font-medium text-gray-900">{title}</h3>
        {!editInputs ? (
          <div className="text-sm text-gray-500">{value}</div>
        ) : (
          <div className="flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="py-1 px-3 mt-2 text-sm border border-blue-200 rounded-lg w-full"
            />
            <button
              onClick={handleSave}
              className="px-2 mt-2 text-sm bg-green-100 border border-green-600 text-green-600 rounded-lg"
            >
              <Check className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
      {buttonText && (
        <button
          onClick={() => {
            if (editInputs) return setEditInputs(false);
            if (goTo) return goTo();
            if (action) return action();
            setEditInputs(true);
          }}
          className="text-sm text-indigo-600 hover:text-indigo-900"
        >
          {editInputs ? "Cancelar" : buttonText}
        </button>
      )}
    </div>
  );
};

export default ProfileItem;
