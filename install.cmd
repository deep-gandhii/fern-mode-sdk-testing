@echo off
set USE_VENV=0

:loop
if "%~1"=="" goto afterloop
if "%~1"=="--use-venv" set USE_VENV=1
shift
goto loop
:afterloop

if "%USE_VENV%"=="1" (
    python -m venv .venv
    call .venv\Scripts\activate
)

pip install build
python -m build --outdir dist .
pip install dist\harness_elevenlabs_latest_python-0.29939.14962-py3-none-any.whl --force-reinstall

if "%USE_VENV%"=="1" (
    deactivate
)
