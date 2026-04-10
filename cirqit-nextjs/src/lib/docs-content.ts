import { DocGroup } from "@/types";

export const DOCS_CONTENT: DocGroup[] = [
  {
    title: "Getting Started",
    items: [
      {
        key: "install",
        heading: "Installation",
        content: `
<h1>Installation</h1>
<p>CirQit requires Python 3.8+ and installs with a single command. NumPy is the only required dependency — matplotlib is optional for visualization.</p>
<div class="docs-code">pip install cirqit</div>
<p>Verify the installation:</p>
<div class="docs-code">python -c "import cirqit; print(cirqit.__version__)"
# 0.1.0</div>
<div class="docs-note">💡 CirQit has zero heavy dependencies. No Qiskit, no TensorFlow, no cloud credentials required.</div>
<h2>Optional Dependencies</h2>
<div class="docs-code">pip install matplotlib   # For circuit visualization and Bloch sphere
pip install scipy        # For advanced MPS bond dimension optimization</div>
<h2>Development Install</h2>
<div class="docs-code">git clone https://github.com/hasnain369/cirqit
cd cirqit
pip install -e ".[dev]"</div>
        `,
      },
      {
        key: "quickstart",
        heading: "Quick Start",
        content: `
<h1>Quick Start</h1>
<p>Create your first quantum circuit in under a minute.</p>
<h2>Bell State</h2>
<div class="docs-code">from cirqit import QuantumCircuit

# Create a 2-qubit circuit
qc = QuantumCircuit(2, name="bell")
qc.h(0).cnot(0, 1).measure_all()

# Run synchronously
counts = qc.run(shots=1024)
print(counts)
# {'00': 511, '11': 513}</div>
<h2>Async Execution with Job IDs</h2>
<div class="docs-code">job = qc.run_async(shots=1024)
print(job.job_id)    # CRQ-20260403-b8399c40
print(job.status)    # DONE
print(job.runtime)   # 24.0ms
job.summary()        # Prints full job report</div>
<h2>Statevector Access</h2>
<div class="docs-code">sv = qc.statevector()
print(sv)   # [0.707+0j, 0, 0, 0.707+0j]

probs = qc.probabilities()
print(probs)  # {'00': 0.5, '11': 0.5}

bv = qc.bloch_vector(0)
print(bv)   # (x, y, z) on Bloch sphere</div>
        `,
      },
      {
        key: "backends",
        heading: "Backends",
        content: `
<h1>Choosing a Backend</h1>
<p>CirQit provides six simulation backends, each optimized for a specific use case.</p>
<table>
<thead><tr><th>Use Case</th><th>Backend</th><th>Class</th></tr></thead>
<tbody>
<tr><td>≤25 qubits, all gates</td><td>Statevector</td><td>QuantumCircuit</td></tr>
<tr><td>100–1000+ qubits, Clifford only</td><td>Clifford</td><td>CliffordCircuit</td></tr>
<tr><td>50–500 qubits, all gates, low ent.</td><td>Tensor Network</td><td>MPSSimulator</td></tr>
<tr><td>Mixed states, Kraus noise</td><td>Density Matrix</td><td>DensityMatrix</td></tr>
<tr><td>Parameterized, optimization</td><td>VQC</td><td>VQC</td></tr>
<tr><td>Fault-tolerant logical qubits</td><td>QEC codes</td><td>SteaneCode etc</td></tr>
</tbody>
</table>
        `,
      },
    ],
  },
  {
    title: "Core API",
    items: [
      {
        key: "circuit",
        heading: "QuantumCircuit",
        content: `
<h1>QuantumCircuit</h1>
<p>Main circuit class with custom NumPy statevector backend.</p>
<h2>Single-Qubit Gates</h2>
<div class="docs-code">qc.h(q)        # Hadamard
qc.x(q)        # Pauli-X
qc.y(q)        # Pauli-Y
qc.z(q)        # Pauli-Z
qc.s(q)        # S gate
qc.t(q)        # T gate
qc.rx(t, q)    # Rotation-X
qc.ry(t, q)    # Rotation-Y
qc.rz(t, q)    # Rotation-Z
qc.p(phi, q)   # Phase gate
qc.u(t,p,l, q) # General unitary</div>
<h2>Two-Qubit Gates</h2>
<div class="docs-code">qc.cnot(ctrl, tgt)   # CNOT
qc.cz(q0, q1)        # Controlled-Z
qc.swap(q0, q1)      # SWAP
qc.crz(theta, c, t)  # Controlled-Rz
qc.cp(phi, c, t)     # Controlled-Phase</div>
<h2>Three-Qubit</h2>
<div class="docs-code">qc.ccx(c0, c1, tgt)    # Toffoli
qc.cswap(ctrl, q0, q1) # Fredkin</div>
<h2>Execution</h2>
<div class="docs-code">qc.run(shots=1024)        # sync
qc.run_async(shots=1024)  # async + Job ID
qc.statevector()           # full state
qc.probabilities()         # outcome probs
qc.bloch_vector(0)         # Bloch (x,y,z)</div>
        `,
      },
      {
        key: "gates",
        heading: "Gates Reference",
        content: `
<h1>Gates Reference</h1>
<div class="docs-code">from cirqit.gates import I, X, Y, Z, H, S, T, Sdg, Tdg, SX
from cirqit.gates import RX, RY, RZ, P, U
from cirqit.gates import CNOT, CZ, CY, SWAP, iSWAP, CRX, CRY, CRZ, CP
from cirqit.gates import Toffoli, Fredkin, GATE_REGISTRY</div>
<h2>Gate Matrix Access</h2>
<div class="docs-code">import numpy as np
from cirqit.gates import H, RX

print(H.matrix())
# [[0.707, 0.707], [0.707, -0.707]]

rx = RX(theta=np.pi/4)
print(rx.matrix())</div>
        `,
      },
      {
        key: "jobs",
        heading: "Job System",
        content: `
<h1>Job System</h1>
<p>Format: <code>CRQ-YYYYMMDD-xxxxxxxx</code></p>
<div class="docs-code">job = qc.run_async(shots=1024)
print(job.job_id)    # CRQ-20260403-b8399c40
print(job.status)    # QUEUED/RUNNING/DONE/ERROR
print(job.runtime)   # 24.0ms
counts = job.result(timeout=60)
job.summary()</div>
<h2>Job Registry</h2>
<div class="docs-code">from cirqit import list_jobs, get_job
list_jobs()
job = get_job("CRQ-20260403-b8399c40")</div>
        `,
      },
    ],
  },
  {
    title: "Advanced",
    items: [
      {
        key: "clifford",
        heading: "Clifford Simulator",
        content: `
<h1>Clifford Simulator</h1>
<p>1000+ qubit simulation using the Aaronson-Gottesman binary tableau algorithm. 80× faster than statevector for Clifford gate sets.</p>
<div class="docs-warn">⚠ Supported gates: H, X, Y, Z, S, S-dag, CNOT, CZ, CY, SWAP only. Non-Clifford gates (T, Rz) are not supported.</div>
<div class="docs-code">from cirqit.clifford import CliffordCircuit, ghz_clifford

qc = CliffordCircuit(100)
qc.h(0)
for i in range(99): qc.cnot(i, i+1)
qc.measure_all()
counts = qc.run(shots=512)

stabs = qc.stabilizers()  # Pauli generators</div>
<h2>GHZ Shortcut</h2>
<div class="docs-code">import time
t0 = time.time()
qc = ghz_clifford(100)
counts = qc.run(shots=200)
print(f"Time: {time.time()-t0:.2f}s")  # ~9.75s</div>
        `,
      },
      {
        key: "noise",
        heading: "Noise Models",
        content: `
<h1>Noise Models</h1>
<div class="docs-code">from cirqit.noise import (
    DepolarizingChannel, BitFlipChannel, PhaseFlipChannel,
    AmplitudeDampingChannel, PhaseDampingChannel, ThermalRelaxationChannel
)

nm = NoiseModel()
nm.add_gate_error("h",    DepolarizingChannel(0.01))
nm.add_gate_error("cnot", DepolarizingChannel(0.02))
nm.add_readout_error(p0_given_1=0.02, p1_given_0=0.02)
qc.set_noise_model(nm)

# Presets
from cirqit.noise import basic_depolarizing, realistic
nm = realistic(p_gate=0.005, p_readout=0.02)</div>
        `,
      },
      {
        key: "vqc",
        heading: "VQC & Gradients",
        content: `
<h1>VQC & Gradients</h1>
<div class="docs-code">from cirqit.vqc import VQC, Parameter

theta = Parameter("theta", 0.5)
qc = VQC(2)
qc.ry(theta, 0).cnot(0,1).measure_all()

grads = qc.gradients(shots=2048)  # parameter-shift rule
qc.optimize(steps=50, lr=0.2)
qc.optimize_adam(steps=50, lr=0.02)</div>
<h2>Ansatze</h2>
<div class="docs-code">from cirqit.vqc import hardware_efficient_ansatz
hea = hardware_efficient_ansatz(n_qubits=4, depth=3)</div>
        `,
      },
      {
        key: "qec",
        heading: "Error Correction",
        content: `
<h1>Quantum Error Correction</h1>
<div class="docs-code">from cirqit.qec import SteaneCode, ShorCode, SurfaceCode, list_codes
list_codes()

st = SteaneCode()
enc = st.encode(logical_state=0)
qubit = st.decode_z_error("101")

sc = SurfaceCode(d=3)
sc.info()</div>
        `,
      },
      {
        key: "optimizer",
        heading: "Circuit Optimizer",
        content: `
<h1>Circuit Optimizer</h1>
<div class="docs-code">from cirqit.optimizer import optimize, compare
opt = optimize(qc, verbose=True)
compare(qc, opt)
# Passes: cancel, merge_rotations, remove_zero_rotations,
#         remove_identity, peephole, commute</div>
        `,
      },
      {
        key: "qasm",
        heading: "QASM I/O",
        content: `
<h1>QASM Import / Export</h1>
<div class="docs-code">from cirqit.qasm import to_qasm, from_qasm, to_qasm_file, from_qasm_file

qasm_str = to_qasm(qc)
to_qasm_file(qc, "circuit.qasm")

qc = from_qasm(qasm_string)
qc = from_qasm_file("circuit.qasm")</div>
        `,
      },
    ],
  },
  {
    title: "Algorithms",
    items: [
      {
        key: "algorithms",
        heading: "Built-in Algorithms",
        content: `
<h1>Built-in Algorithms</h1>
<div class="docs-code">from cirqit.algorithms import (
    bell_state, ghz_state, qft, qft_inverse,
    deutsch_jozsa, bernstein_vazirani,
    teleportation, superdense_coding,
    phase_estimation, random_circuit
)

bell_state("00").measure_all().run(1024)
ghz_state(5).measure_all().run(1024)
bernstein_vazirani("1011").run(1)
phase_estimation(n_count=4, theta=0.25).run(1024)</div>
        `,
      },
    ],
  },
];
