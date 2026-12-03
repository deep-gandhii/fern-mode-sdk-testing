python -m venv .venv
call .venv\Scripts\activate
pip install build
python -m build --outdir dist ..\
pip install dist\harness_elevenlabs_latest_python-0.29937.41819-py3-none-any.whl --force-reinstall
