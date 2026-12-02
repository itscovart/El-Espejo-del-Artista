import { useState } from "react";

export default function PasswordModal({ onContinue, onClose }) {
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const isValid =
        password.length >= 8 &&
        confirmPassword.length >= 8 &&
        password === confirmPassword;

    const handleCancel = () => {
        setPassword("");
        setConfirmPassword("");
        setShowPassword(false);
        setShowConfirmPassword(false);
        onClose();
    };

    const handleContinue = () => {
        if (!isValid) return;

        onContinue(password);
        handleCancel();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">

            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

                <h2 className="mb-2 text-xl font-bold text-gray-800">
                    Establecer contraseña
                </h2>

                <p className="mb-6 text-sm text-gray-500">
                    Ingresa y confirma tu contraseña. Debe contener
                    al menos 8 caracteres.
                </p>

                <div className="mb-4">
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Contraseña
                    </label>

                    <div className="flex overflow-hidden rounded-lg border border-gray-300 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-200">
                        <input
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Ingresa tu contraseña"
                            className="w-full min-w-0 px-3 py-2 outline-none"
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="px-3 text-sm text-blue-600 hover:bg-gray-100"
                        >
                            {showPassword ? "Ocultar" : "Mostrar"}
                        </button>
                    </div>

                    {password.length > 0 && password.length < 8 && (
                        <p className="mt-1 text-xs text-red-500">
                            Mínimo 8 caracteres.
                        </p>
                    )}
                </div>

                <div className="mb-2">
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Confirmar contraseña
                    </label>

                    <div className="flex overflow-hidden rounded-lg border border-gray-300 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-200">
                        <input
                            type={showConfirmPassword ? "text" : "password"}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Confirma tu contraseña"
                            className="w-full min-w-0 px-3 py-2 outline-none"
                        />

                        <button
                            type="button"
                            onClick={() =>
                                setShowConfirmPassword(!showConfirmPassword)
                            }
                            className="px-3 text-sm text-blue-600 hover:bg-gray-100"
                        >
                            {showConfirmPassword ? "Ocultar" : "Mostrar"}
                        </button>
                    </div>

                    {confirmPassword.length > 0 && (
                        <>
                            {confirmPassword.length < 8 ? (
                                <p className="mt-1 text-xs text-red-500">
                                    Mínimo 8 caracteres.
                                </p>
                            ) : password !== confirmPassword ? (
                                <p className="mt-1 text-xs text-red-500">
                                    Las contraseñas no coinciden.
                                </p>
                            ) : (
                                <p className="mt-1 text-xs text-green-600">
                                    Las contraseñas coinciden.
                                </p>
                            )}
                        </>
                    )}
                </div>

                <div className="mt-6 flex justify-end gap-3">

                    <button
                        type="button"
                        onClick={handleCancel}
                        className="rounded-lg border border-gray-300 px-5 py-2 text-gray-700 hover:bg-gray-100"
                    >
                        Cancelar
                    </button>

                    <button
                        type="button"
                        onClick={handleContinue}
                        disabled={!isValid}
                        className="rounded-lg bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        Continuar
                    </button>

                </div>

            </div>
        </div>
    );
}
